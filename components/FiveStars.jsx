import React from "react"
import { Star } from "lucide-react"

const FiveStars = ({ rating }) => {
  return (
    <div className="flex items-center space-x-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-6 h-6 ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
        />
      ))}
    </div>
  )
}

export default FiveStars

