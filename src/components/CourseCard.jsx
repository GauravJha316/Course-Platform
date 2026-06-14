function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition">
      <div className="h-40 bg-blue-100 flex items-center justify-center">
        <span className="text-4xl font-bold text-blue-600">
          {course.category}
        </span>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{course.level}</span>
          <span>{course.duration}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mt-3">
          {course.title}
        </h3>

        <p className="text-gray-500 text-sm mt-2">
          {course.description}
        </p>

        <div className="flex items-center gap-2 mt-4">
          <span className="text-yellow-500">★</span>
          <span className="font-semibold">{course.rating}</span>
          <span className="text-gray-500">({course.students} students)</span>
        </div>

        <div className="flex justify-between items-center mt-5">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ₹{course.price}
            </span>
            <span className="text-gray-400 line-through ml-2">
              ₹{course.oldPrice}
            </span>
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;