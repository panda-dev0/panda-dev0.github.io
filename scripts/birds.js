document.addEventListener("DOMContentLoaded", function () {
    (function () {
        var d = document, w = innerWidth, h = innerHeight, n = 90, i = 0, bs = [];
        var c = d.createElement("canvas");
        c.style.position = "fixed";
        c.style.top = 0;
        c.style.left = 0;
        c.style.width = "100%";
        c.style.height = "100%";
        c.style.pointerEvents = "none";
        d.body.prepend(c);
        var x = c.getContext("2d");
        function r() { w = innerWidth; h = innerHeight; c.width = w; c.height = h }
        r();
        addEventListener("resize", r);

        var mouse = { x: w / 2, y: h / 2 };

        for (; i < n; i++) {
            bs.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() * 2 - 1) * 2,
                vy: (Math.random() * 2 - 1) * 2,
                wing: Math.random() * 6.28,
                follow: i >= 75 // last 15 follow cursor
            })
        }

        addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });

        function f() {
            x.clearRect(0, 0, w, h);
            for (i = 0; i < n; i++) {
                var o = bs[i];

                var target = { x: Math.random() * w, y: Math.random() * h };
                if (o.follow) target = mouse;

                var ax = target.x - o.x, ay = target.y - o.y;
                var l = Math.sqrt(ax * ax + ay * ay) || 1;
                ax /= l; ay /= l;

                o.vx += ax * 0.02 + (Math.random() * 0.1 - 0.05);
                o.vy += ay * 0.02 + (Math.random() * 0.1 - 0.05);

                var s = Math.sqrt(o.vx * o.vx + o.vy * o.vy);
                if (s > 3) { o.vx *= 3 / s; o.vy *= 3 / s }

                o.x += o.vx;
                o.y += o.vy;

                if (o.x < 0) o.x = w;
                if (o.x > w) o.x = 0;
                if (o.y < 0) o.y = h;
                if (o.y > h) o.y = 0;

                o.wing += 0.3;

                var a = Math.atan2(o.vy, o.vx);

                x.save();
                x.translate(o.x, o.y);
                x.rotate(a);
                x.fillStyle = "#000";
                x.beginPath();
                x.moveTo(-10, 0);
                x.lineTo(0, -6 * Math.abs(Math.sin(o.wing)));
                x.lineTo(10, 0);
                x.lineTo(0, 6 * Math.abs(Math.sin(o.wing)));
                x.closePath();
                x.fill();
                x.restore();
            }
            requestAnimationFrame(f)
        }
        f();
    })();
});