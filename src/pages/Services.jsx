const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Building responsive and modern websites using React, HTML, CSS, and JavaScript.',
    icon: '🌐',
  },
  {
    id: 2,
    title: 'UI/UX Design',
    description: 'Designing intuitive and attractive user interfaces for web and mobile applications.',
    icon: '🎨',
  },
  {
    id: 3,
    title: 'SEO Optimization',
    description: 'Improving website visibility and ranking on search engines through proven SEO strategies.',
    icon: '🔍',
  },
  {
    id: 4,
    title: 'Mobile App Development',
    description: 'Creating high-performance Android and iOS apps using modern frameworks like React Native.',
    icon: '📱',
  },
]

export default function Services() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Our Services</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map(service => (
          <div
            key={service.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h2 className="text-2xl font-semibold mb-2">{service.title}</h2>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
