import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Lisa Sharratt",
    timeAgo: "a year ago",
    text: "Great value, great host, great food (especially for the price). What's not to like. Peaceful setting, very quiet and tranquil. The host is very concerned that you are looked after. It is a bit out of town, but it's great for us as we are on bicycles. Can recommend.",
    rating: 5,
  },
  {
    name: "Gayantha Thilakarathna",
    timeAgo: "3 years ago",
    text: "Stayed in first week of November 2022. Great hospitality of the owner. Worth to money what we pay. I payed 4500 LKR for an AC cottage. There were 2 double beds. We all were 4 adults. Suitable for a family.",
    rating: 4,
  },
  {
    name: "Anne Beaumeister",
    timeAgo: "4 months ago",
    text: "Very pretty place just a stone's throw from the city and the temple of Anuradhapura. The environment is calm and the rooms are charming. You feel like you're in the middle of the jungle. Bliss.",
    rating: 5,
  },
  {
    name: "Ruwan Nishantha",
    timeAgo: "a year ago",
    text: "I recently stayed at කැලෑව Eco Resort and had an exceptional experience. The resort is nestled in a beautiful location, surrounded by stunning natural scenery that offers a perfect escape from the city life. The rooms were spacious, clean.",
    rating: 5,
  },
  {
    name: "Kavindu Nimeesh",
    timeAgo: "5 months ago",
    text: "This place has a peaceful atmosphere while preserving the natural environment. I recommend it as a high-class place to spend a vacation.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="section-padding bg-card">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Guest Experiences
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground font-light">
            What Our Guests Say
          </h2>
          <div className="divider-gold mt-6 mb-6" />
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-gold text-gold" />
              ))}
            </div>
            <span className="font-serif text-2xl text-foreground">4.9</span>
            <span className="font-body text-sm text-muted-foreground">· 33 Google Reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-background border border-border p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-muted-foreground leading-relaxed italic mb-6">
                "{review.text}"
              </p>
              <div>
                <p className="font-serif text-foreground">{review.name}</p>
                <p className="font-body text-xs text-muted-foreground">{review.timeAgo}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
