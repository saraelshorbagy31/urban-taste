const targetDate = new Date("December 31, 2026 23:59:59").getTime();

const updateTimer = () => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("days").innerText = d < 10 ? '0' + d : d;
    document.getElementById("hours").innerText = h < 10 ? '0' + h : h;
    document.getElementById("mins").innerText = m < 10 ? '0' + m : m;
};

setInterval(updateTimer, 1000);

document.getElementById('eventForm').onsubmit = (e) => {
    e.preventDefault();
    alert("تم استلام طلبك! سنتواصل معك قريباً.");
};