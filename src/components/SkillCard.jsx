import { Link } from 'react-router-dom';

function SkillCard({ skill }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-slate-700">
      {/* Skill image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={skill.image} 
          alt={skill.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {skill.category}
          </span>
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded text-xs font-semibold ${
            skill.level === 'Beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            skill.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
            'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
          }`}>
            {skill.level}
          </span>
        </div>
      </div>

      {/* Skill content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2">
            {skill.title}
          </h3>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {formatPrice(skill.price)}
            </p>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {skill.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            <i className="fas fa-star text-yellow-500"></i>
            <span className="font-semibold text-gray-900 dark:text-white">{skill.rating}</span>
            <span className="text-gray-500 text-sm">({skill.students})</span>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
            <i className="far fa-clock mr-1"></i>
            <span>{skill.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-2">
              <i className="fas fa-chalkboard-teacher text-blue-600 dark:text-blue-300 text-sm"></i>
            </div>
            <span className="text-sm text-gray-700 dark:text-gray-300">{skill.instructor}</span>
          </div>
          <div className="text-gray-600 dark:text-gray-400 text-sm">
            <i className="fas fa-book-open mr-1"></i>
            {skill.lessons} lessons
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex space-x-3">
          <Link
            to={`/skills/${skill.id}`}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors"
          >
            View Details
          </Link>
          <Link
            to={`/booking/${skill.id}`}
            className="flex-1 border border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-center py-2 px-4 rounded-lg font-medium transition-colors"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SkillCard;