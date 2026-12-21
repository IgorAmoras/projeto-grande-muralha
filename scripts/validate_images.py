from catalog import load, ROOT, check

if __name__=='__main__':
    photos=local=0
    for e in load()['experiences']:
        if not e['images']:print(e['id'],'· sem foto')
        for im in e['images']:
            photos+=1
            if not im['verified']:print(im['id'],'· revisar procedência')
            if im['local_path']:
                file=ROOT/im['local_path']
                check(file.read_bytes().startswith((b'\xff\xd8\xff',b'RIFF',b'\x89PNG')),str(file))
                local+=1
    print(photos,'referências ·',local,'locais ·',photos-local,'remotas')
