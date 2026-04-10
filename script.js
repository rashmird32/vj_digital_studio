const testimonials = [
  {
    text: "I love your system. I am completely blown away.",
    name: "Mary Doe",
    role: "CEO & Founder"
  },
  {
    text: "Amazing service! The website looks clean and professional.",
    name: "John Smith",
    role: "Startup Owner"
  },
  {
    text: "Highly recommended. Great experience working together.",
    name: "Anita Sharma",
    role: "Business Owner"
  }
];

let index = 0;

function showTestimonial() {
  document.querySelector(".quote").innerText = testimonials[index].text;
  document.getElementById("name").innerText = testimonials[index].name;
  document.getElementById("role").innerText = testimonials[index].role;
}

function next() {
  index = (index + 1) % testimonials.length;
  showTestimonial();
}

function prev() {
  index = (index - 1 + testimonials.length) % testimonials.length;
  showTestimonial();
}
