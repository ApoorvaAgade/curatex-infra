import React from 'react';
import ServiceCard from './ServiceCard';

const serviceData = [
  { title: 'SPORTS', sub: 'INFRASTRUCTURE', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800' },
  { title: 'INTERIOR', sub: 'DESIGN', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800' },
  { title: 'CIVIL', sub: 'INFRASTRUCTURE', img: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=800' },
  { title: 'PROJECT', sub: 'MANAGEMENT', img: 'https://images.unsplash.com/photo-1504307651254-35680f3366d4?q=80&w=800' },
];

const Services = () => {
  return (
    <section className="py-12 px-6 md:px-16 max-w-[1500px] mx-auto">
      {/* 4-column grid for desktop, 1-column for mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-[650px]">
        {serviceData.map((item, index) => (
          <ServiceCard 
            key={index}
            title={item.title}
            sub={item.sub}
            img={item.img}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;