#!/bin/bash

year=$1
day=$2

cd "$year" || exit 1
exec tsx "$day.ts"
