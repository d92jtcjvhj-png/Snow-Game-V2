#!/bin/bash
# tutto.sh [cartella uscite]: i due elenchi completi, 3 processi alla volta, un minuto circa ciascuno
cd "$(dirname "$0")"; D=${1:-grezzi}; mkdir -p $D; C=../capo
{ for i in $(seq 1 7); do echo "$C/trick.json $D/t_$i.json $i/7"; done; for i in $(seq 1 11); do echo "$C/tutti_extra.json $D/e_$i.json $i/11"; done; } | xargs -P 3 -L 1 node misure.cjs
