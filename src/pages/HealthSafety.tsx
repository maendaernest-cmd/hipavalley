import React from 'react';
import { motion } from 'motion/react';
import { Shield, Award, Users, AlertTriangle, CheckCircle, HardHat } from 'lucide-react';

const HealthSafetyPage = () => {
  const safetyPrinciples = [
    {
      icon: Shield,
      title: 'Zero Harm Policy',
      description: 'We are committed to achieving zero harm on all our construction sites through rigorous safety protocols and continuous training.'
    },
    {
      icon: Users,
      title: 'Team Safety',
      description: 'Every team member is trained and certified in occupational health and safety, ensuring a safe working environment for all.'
    },
    {
      icon: AlertTriangle,
      title: 'Risk Management',
      description: 'Comprehensive risk assessments conducted before project commencement with ongoing monitoring throughout construction.'
    },
    {
      icon: Award,
      title: 'Certified Excellence',
      description: 'Fully compliant with Zimbabwean occupational health and safety regulations and international best practices.'
    }
  ];

  const safetyStats = [
    { number: '0', label: 'Fatalities in 15+ years' },
    { number: '100%', label: 'Safety Compliance Rate' },
    { number: '24/7', label: 'Safety Monitoring' },
    { number: '50+', label: 'Certified Safety Officers' }
  ];

  const certifications = [
    'ISO 45001:2018 Occupational Health and Safety',
    'Zimbabwe Occupational Health and Safety Act Compliance',
    'Construction Industry Development Board (CIDB) Certified',
    'Environmental Management Agency (EMA) Approved',
    'First Aid and Emergency Response Certified',
    'Fire Safety and Prevention Certified'
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=2000"
            alt="Construction safety"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              Health & Safety
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl">
              Committed to maintaining the highest safety standards in Zimbabwe's construction industry
            </p>
          </motion.div>
        </div>
      </section>

      {/* Safety Stats */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {safetyStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-orange-100 text-sm uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Principles */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em] mb-4">Our Commitment</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Safety Principles</h3>
            <p className="text-gray-600 text-lg">
              Safety is not just a priority—it's our core value embedded in every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {safetyPrinciples.map((principle, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6"
              >
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 flex-shrink-0">
                  <principle.icon size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">{principle.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{principle.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em] mb-4">Certifications</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Industry Compliance</h3>
            <p className="text-gray-600 text-lg">
              Fully certified and compliant with Zimbabwean and international safety standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4"
              >
                <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
                <span className="text-gray-700 font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Procedures */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em] mb-4">Procedures</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Safety Protocols</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 text-white p-8 rounded-3xl">
              <HardHat className="text-orange-500 mb-6" size={48} />
              <h4 className="text-xl font-bold mb-4">Pre-Construction</h4>
              <ul className="space-y-3 text-gray-300">
                <li>• Site risk assessment</li>
                <li>• Safety induction training</li>
                <li>• Equipment inspection</li>
                <li>• Emergency planning</li>
              </ul>
            </div>
            <div className="bg-gray-900 text-white p-8 rounded-3xl">
              <HardHat className="text-orange-500 mb-6" size={48} />
              <h4 className="text-xl font-bold mb-4">During Construction</h4>
              <ul className="space-y-3 text-gray-300">
                <li>• Daily safety briefings</li>
                <li>• Continuous monitoring</li>
                <li>• Regular inspections</li>
                <li>• Incident reporting</li>
              </ul>
            </div>
            <div className="bg-gray-900 text-white p-8 rounded-3xl">
              <HardHat className="text-orange-500 mb-6" size={48} />
              <h4 className="text-xl font-bold mb-4">Post-Construction</h4>
              <ul className="space-y-3 text-gray-300">
                <li>• Site safety audit</li>
                <li>• Handover procedures</li>
                <li>• Documentation review</li>
                <li>• Lessons learned</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HealthSafetyPage;
