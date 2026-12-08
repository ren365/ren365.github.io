#!/usr/bin/env bash
# Start a live-reloading local preview at http://localhost:4000
set -e
cd "$(dirname "$0")/.."
export BUNDLE_GEMFILE="$PWD/Gemfile.local"
bundle check >/dev/null 2>&1 || bundle install --local || bundle install
exec bundle exec jekyll serve --config _config.yml,_config.dev.yml \
  --host 127.0.0.1 --port 4000 --livereload "$@"
