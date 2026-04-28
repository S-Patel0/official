</style><script>// Simple Scroll Animation for Stats
document.addEventListener("DOMContentLoaded", () => {
    const subCount = document.getElementById('subCount');
    let count = 912000; // Starting point
   
    const updateCount = () => {
        if (count < 912552) {
            count += 5;
            subCount.innerText = count.toLocaleString();
            setTimeout(updateCount, 1);
        } else {
            subCount.innerText = "9,12,552";
        }
    };

    updateCount();
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
window.onscroll = function() {
    const logo = document.querySelector(".logo-img");
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        logo.style.width = "40px";
        logo.style.height = "40px";
    } else {
        logo.style.width = "50px";
        logo.style.height = "50px";
    }
};
</script> 