"""Optional cartography build. Run with Python + GDAL, NumPy and ImageMagick.
Source: Natural Earth 1:10m v4.1, via QGIS resources/data/world_map.gpkg.
Only region label anchors and a raster mask are generated. No site coordinates.
"""
from pathlib import Path
import json
import sys

import numpy as np
from osgeo import gdal, ogr
import subprocess

gdal.UseExceptions()
ROOT = Path(__file__).resolve().parents[1]
N = 8192
ids = dict(zip("AH BJ CQ FJ GD GS GX GZ HA HB HE HI HL HN JL JS JX LN MO NM NX QH SC SD SH SN SX TJ XJ XZ YN ZJ".split(),
               "Anhui Beijing Chongqing Fujian Guangdong Gansu Guangxi Guizhou Henan Hubei Hebei Hainan Heilongjiang Hunan Jilin Jiangsu Jiangxi Liaoning Macau Inner_Mongol Ningxia Qinghai Sichuan Shandong Shanghai Shaanxi Shanxi Tianjin Xinjiang Xizang Yunnan Zhejiang".split()))
names = {v.replace('_',' '): k for k,v in ids.items()}
source = ogr.Open(sys.argv[1])
layers = source.GetLayerByName("states_provinces")
layers.SetAttributeFilter("iso_a2 in ('CN','MO','HK')")
regions = {}
for item in layers:
    code = 'HK' if item['iso_a2']=='HK' else names.get(item['name'])
    if code:
        shape = item.GetGeometryRef().Clone()
        regions[code] = shape if code not in regions else regions[code].Union(shape)
codes = sorted(regions)
assert len(codes)==33
mem = ogr.GetDriverByName("Memory").CreateDataSource('shapes')
out = mem.CreateLayer('areas',layers.GetSpatialRef(),ogr.wkbUnknown)
out.CreateField(ogr.FieldDefn('idx',ogr.OFTInteger))
anchors = {}
for i,code in enumerate(codes,1):
    geom = regions[code]
    point = geom.PointOnSurface()
    anchors[code] = [round(point.GetX(),4),round(point.GetY(),4)]
    feat = ogr.Feature(out.GetLayerDefn())
    feat['idx'] = i
    feat.SetGeometry(geom)
    out.CreateFeature(feat)
r = gdal.GetDriverByName('MEM').Create('',N,N//2,1,gdal.GDT_Byte)
r.SetGeoTransform((-180,360/N,0,90,0,-360/N))
r.SetProjection(layers.GetSpatialRef().ExportToWkt())
gdal.RasterizeLayer(r,[1],source.GetLayerByName('countries'),burn_values=[1])
land = r.ReadAsArray()
r.GetRasterBand(1).Fill(0)
gdal.RasterizeLayer(r,[1],out,options=['ATTRIBUTE=idx'])
region = r.ReadAsArray()
# Keep the region index in the high bits for picking and borders.
raster = region*4+land
raster[region>0] = region[region>0]*4
for axis in (0,1):
    raster[(land!=np.roll(land,1,axis)) & (region==0)] = 2
    raster[(region!=np.roll(region,1,axis)) & (region>0)] = region[(region!=np.roll(region,1,axis)) & (region>0)]*4+1
for offset in [-1,1,-2,2]:
    for axis in (0,1):
        side = np.roll(region,offset,axis)
        raster[(side>0)&(region==0)] = 3
        mask = (side==0)&(region>0)
        raster[mask] = region[mask]*4+2
dest = ROOT/'web'/'vendor'
subprocess.run(["convert","-size",f"{N}x{N//2}","-depth","8","gray:-","-define","png:color-type=0",str(dest/"earth.png")],input=raster.tobytes(),check=True)
(dest/'anchors.json').write_text(json.dumps(anchors,indent=2)+'\n')
