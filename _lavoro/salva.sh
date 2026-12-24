#!/bin/bash
# Copia qui strumenti di prova, elenchi dei trick e difetti trovati, poi salva sul ramo. Cartella provvisoria: si toglie a lavoro finito.
S=/tmp/claude-0/s/750120663453/scratchpad; D=/home/user/Snow-Game-V2/_lavoro; cd "$D" || exit 1
mkdir -p lib capo rev fisica scelta pose misure
cp $S/BRIEF.md $S/REVISIONE.md $S/CORREZIONE.md $S/VERIFICA.md $S/FASE2.md . ; cp $S/lib/*.cjs $S/lib/*.py lib/; cp $S/out/capo/{trick,extra,tutti_extra}.json $S/out/capo/giro.cjs capo/
cp $S/out/rev/*.json rev/ 2>/dev/null; cp $S/out/fisica/{catalogo,salto,verifica,cerca,base}.cjs fisica/; gzip -c $S/out/fisica/catalogo.json > fisica/catalogo.json.gz
cp $S/out/scelta/{check,comandi,lib2}.cjs scelta/ 2>/dev/null; cp $S/out/pose/{num,extra,lab}.cjs pose/ 2>/dev/null; cp $S/out/misure/*.cjs $S/out/misure/tutto.sh $S/out/misure/chiave_prima.txt misure/ 2>/dev/null
mkdir -p rotazione; cp $S/out/rotazione/{trick,extra,tutti_extra}.json $S/out/rotazione/consegna.md rotazione/ 2>/dev/null; cp $S/out/rotazione/*.cjs rotazione/ 2>/dev/null; for f in $S/out/*/verdetto.md $S/out/*/consegna.md; do [ -f "$f" ] && cp "$f" rev/$(basename $(dirname $f))_$(basename $f); done
cp $S/out/fase2/*.cjs $S/out/fase2/LEGGIMI.txt fase2/ 2>/dev/null
mkdir -p gobba; cp $S/out/gobba/{trick,extra}.json gobba/ 2>/dev/null; cp -r $S/out/fase2/strumenti $S/out/fase2/strumenti_partenza fase2/ 2>/dev/null; find fase2 \( -name "*.png" -o -name "*.jpg" -o -name "*.html" \) -delete
# modifiche dei correttori non ancora unite, come patch
mkdir -p rami; rm -f rami/r2-*; for w in $S/wt/f[234]-*; do n=$(basename $w); git -C $w diff $(git -C $w merge-base HEAD claude/youthful-pascal-h8ssb3) -- index.html > rami/$n.patch; done
cd ..; git add _lavoro index.html; git commit -qm "${1:-Salvataggio del lavoro in corso}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01FQN3phyUGkd4AAecLnghdd" ; git push -q -u origin claude/youthful-pascal-h8ssb3 && git log --oneline -1 && git status -sb | head -1
