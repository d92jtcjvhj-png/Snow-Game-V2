#!/bin/bash
# salva lo stato della fase 4 nel ramo: appunti + i commit dei rami di lavoro (che non si caricano) in un solo file
S=/tmp/claude-0/s/750120663453/scratchpad; cd /home/user/Snow-Game-V2 || exit 1
cp $S/FASE4.md $S/CURVA2.md $S/CURVA3.md _lavoro/
git bundle create -q _lavoro/fase4/rami.bundle 2628f1a..lavoro/f5 2628f1a..lavoro/f5-neve 2628f1a..lavoro/f5-curva 2628f1a..lavoro/f5-curva-quattro-modi 2628f1a..lavoro/f5-unito lavoro/f5-fluido lavoro/f5-corpo lavoro/f5-attacchi
cp "$S/reports/Slancio di partenza snowboard.md" _lavoro/fase4/ricerca/rapporto.md
git add _lavoro appunti; git diff --cached --quiet && exit 0
git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01FQN3phyUGkd4AAecLnghdd"
git push -q -u origin claude/youthful-pascal-h8ssb3; git log --oneline -1 | cat
