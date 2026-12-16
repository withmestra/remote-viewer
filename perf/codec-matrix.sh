#!/bin/zsh
# Codec matrix on the test PC (see RESULTS-codec.md). Usage: codec-matrix.sh <name> <codec> <quality|""> <fps|"">
# Env: RD_HOST RD_PASS RD_KEY RD_ID RD_RELAY; PC_SSH_KEY. Host CPU is sampled with typeperf over ssh (read-only) during the fps phase.
set -u
cd "$(dirname "$0")/.."
name=$1; codec=$2; q=$3; f=$4
out=perf/out-codec/$name; mkdir -p $out
pc() { ssh -n -o HostKeyAlias=192.168.1.108 -o ConnectTimeout=8 -i $HOME/.ssh/mestra_testpc_ed25519 cersyd@192.168.1.109 "$@"; }
export RD_CODEC=$codec; [[ -n $q ]] && export RD_QUALITY=$q; [[ -n $f ]] && export RD_FPS=$f
export PERF_PROFILES=baseline PERF_MODES=${PERF_MODES:-control} PERF_N=${PERF_N:-20} PERF_FPS_N=${PERF_FPS_N:-20} PERF_WINDOW_MS=${PERF_WINDOW_MS:-12000}
echo "== $name codec=$codec q=$q fps=$f"
PERF_TESTS=first,input PERF_OUT=$out/a node perf/run.mjs > $out/a.log 2>&1
# fps phase with host sampling; counters cover the host, the Player and standby
nw=2; [[ -n ${PERF_SKIP_SWEEP:-} ]] && nw=1
secs=$(( PERF_FPS_N * (PERF_WINDOW_MS/1000*nw + 6 + 9) + 20 ))
c='"\Process(rustdesk*)\% Processor Time" "\Process(rustdesk*)\Working Set - Private" "\Process(mestra-player*)\% Processor Time" "\Process(mestra-standby*)\% Processor Time" "\Process(rustdesk*)\ID Process" "\Process(mestra-player*)\ID Process" "\Processor(_Total)\% Processor Time" "\Memory\Available MBytes"'
pc "wmic os get LocalDateTime /value" > $out/pc-clock-start.txt; date +%s > $out/mac-clock-start.txt
pc "typeperf $c -sc $secs -si 1" > $out/typeperf.csv 2> $out/typeperf.err &
spid=$!
sleep 3
PERF_TESTS=fps PERF_OUT=$out/b node perf/run.mjs > $out/b.log 2>&1
wait $spid 2>/dev/null   # typeperf ends itself after -sc samples
echo "done $name"
