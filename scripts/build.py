from catalog import load, ROOT
from generate_obsidian import generate as vault
from generate_web import generate as web
import argparse


def build(private=False):
    data = load(private)
    root = ROOT/'private' if private else ROOT
    vault(data,root/'vault')
    web(data,root/'dist')
    print(root, '·',len(data['experiences']),'fichas')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--private', action='store_true')
    build(parser.parse_args().private)
