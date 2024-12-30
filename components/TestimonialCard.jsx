export default function TestimonialCard({ testimonial }) {
    return (
      <div className="testimonial-card bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-4">"{testimonial.quote}"</p>
        <p className="font-semibold text-[#f875aa]">{testimonial.name}</p>
      </div>
    )
  }
  
  