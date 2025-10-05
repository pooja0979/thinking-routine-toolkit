
import React from 'react';
import { Link } from 'react-router-dom';
import { LearnerAttribute } from '../types';
import { ICONS } from '../constants';

interface AttributeCardProps {
  attribute: LearnerAttribute;
  icon: React.ReactNode;
  to: string;
  enabled: boolean;
  delay: number;
}

const AttributeCard: React.FC<AttributeCardProps> = ({ attribute, icon, to, enabled, delay }) => {
  const baseClasses = "p-6 rounded-lg shadow-lg h-full flex flex-col items-center justify-center text-center transition-all duration-300 transform opacity-0 animate-fade-in-up";
  const enabledClasses = "bg-white hover:scale-105 hover:shadow-2xl hover:bg-brand-light-blue cursor-pointer group";
  const disabledClasses = "bg-gray-200 opacity-50 cursor-not-allowed grayscale";
  
  const content = (
      <div className={`${baseClasses} ${enabled ? enabledClasses : disabledClasses}`} style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}>
          <div className={`mb-4 text-brand-cyan group-hover:text-brand-dark-blue transition-colors duration-300 ${!enabled && 'text-gray-500'}`}>{icon}</div>
          <h3 className="text-xl font-bold text-brand-dark-blue">{attribute}</h3>
          {!enabled && <span className="text-xs font-semibold text-gray-600 mt-2 bg-gray-300 px-2 py-1 rounded-full">Coming Soon</span>}
      </div>
  );
  
  return enabled ? <Link to={to}>{content}</Link> : <div>{content}</div>;
};

const HomePage: React.FC = () => {
  const attributes = [
    { name: LearnerAttribute.Curious, icon: ICONS.curious, to: '/curious', enabled: true },
    { name: LearnerAttribute.Creative, icon: ICONS.creative, to: '/creative', enabled: false },
    { name: LearnerAttribute.Collaborative, icon: ICONS.collaborative, to: '/collaborative', enabled: true },
    { name: LearnerAttribute.Committed, icon: ICONS.committed, to: '/committed', enabled: false },
    { name: LearnerAttribute.Compassionate, icon: ICONS.compassionate, to: '/compassionate', enabled: false },
    { name: LearnerAttribute.Critical, icon: ICONS.critical, to: '/critical', enabled: false },
  ];

  return (
    <div className="space-y-12">
      <div className="text-center p-10 rounded-lg shadow-md bg-gradient-to-br from-brand-dark-blue to-brand-cyan">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">NAE Learner Attributes Toolkit</h1>
        <p className="text-lg text-blue-100">Select a learner attribute to explore related thinking routines.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {attributes.map((attr, index) => (
          <AttributeCard key={attr.name} attribute={attr.name} icon={attr.icon} to={attr.to} enabled={attr.enabled} delay={index * 100} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;