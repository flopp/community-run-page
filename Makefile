.PHONY: serve

serve:
	mkdir -p www/img
	cp data/*.jpg www/img/
	@python3 -m http.server 8000 --directory www/ & \
	server_pid=$$!; \
	trap 'kill "$$server_pid" 2>/dev/null || true; wait "$$server_pid" 2>/dev/null || true' EXIT INT TERM; \
	python3 -m webbrowser -t http://127.0.0.1:8000/; \
	wait "$$server_pid"

upload: 
	@rsync \
		-avz \
		www/ \
		echeclus.uberspace.de:/var/www/virtual/floppnet/club.freiburg.run/
