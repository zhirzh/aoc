#!/bin/bash

cmd=$1
shift

case $cmd in
test)
	year=$1
	day=$2
	cd "$year" || exit 1
	exec tsx "$day.ts"
	;;
watch)
	year=$1
	day=$2
	cd "$year" || exit 1
	exec tsx watch "$day.ts"
	;;
*)
	echo "Unknown command: $cmd"
	exit 1
	;;
esac
