import React from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail, Phone, MapPin, Award, Users } from 'lucide-react';

const TeamPage = () => {
  const leadership = [
    {
      name: "Michael Chinhanga",
      title: "Managing Director & Founder",
      bio: "Founded Hipavalley in 2010 with over 20 years of construction industry experience. Michael holds a BSc in Civil Engineering from UZ and has led major projects across Zimbabwe including commercial complexes and luxury residential developments.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&face=center",
      email: "m.chinhanga@hipavalley.co.zw",
      phone: "+263 242 123 456",
      linkedin: "#"
    },
    {
      name: "Sarah Moyo",
      title: "Operations Director",
      bio: "Sarah oversees all construction operations with 15 years of project management experience. She holds an MSc in Construction Management and is certified in PMI and Health & Safety compliance.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&h=400&face=center",
      email: "s.moyo@hipavalley.co.zw",
      phone: "+263 242 123 457",
      linkedin: "#"
    },
    {
      name: "Tendai Ndlovu",
      title: "Technical Director",
      bio: "Tendai leads our technical team with expertise in structural engineering and sustainable building practices. With 12 years at Hipavalley, he ensures all projects meet international quality standards.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&face=center",
      email: "t.ndlovu@hipavalley.co.zw",
      phone: "+263 242 123 458",
      linkedin: "#"
    },
    {
      name: "Grace Kamwendo",
      title: "Finance & Admin Director",
      bio: "Grace manages all financial operations and administrative functions. She's a CPA with extensive experience in construction finance and has been instrumental in our growth strategy.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&face=center",
      email: "g.kamwendo@hipavalley.co.zw",
      phone: "+263 242 123 459",
      linkedin: "#"
    }
  ];

  const departmentHeads = [
    {
      name: "James Matenga",
      title: "Head of Projects",
      department: "Project Management",
      experience: "10 years"
    },
    {
      name: "Patience Gumbo",
      title: "Head of HR",
      department: "Human Resources",
      experience: "8 years"
    },
    {
      name: "Rufaro Kaseke",
      title: "Head of Procurement",
      department: "Supply Chain",
      experience: "12 years"
    },
    {
      name: "Simba Dube",
      title: "Head of Quality Control",
      department: "Quality Assurance",
      experience: "15 years"
    }
  ];

  const teamStats = [
    { number: "50+", label: "Professional Staff" },
    { number: "200+", label: "Skilled Workers" },
    { number: "15+", label: "Years Average Experience" },
    { number: "100%", label: "Local Zimbabwean Team" }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000"
            alt="Team collaboration"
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
              Meet Our Team
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl">
              The experienced professionals building Harare's future
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {teamStats.map((stat, i) => (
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

      {/* Leadership Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em] mb-4">Leadership</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Executive Team</h3>
            <p className="text-gray-600 text-lg">
              Led by industry veterans with decades of combined experience in Zimbabwe's construction sector
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {leadership.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 md:h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 md:w-2/3">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-orange-600 font-semibold mb-4">{member.title}</p>
                    <p className="text-gray-600 mb-6 leading-relaxed">{member.bio}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-gray-600">
                        <Mail size={16} />
                        <a href={`mailto:${member.email}`} className="hover:text-orange-600 transition-colors">
                          {member.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone size={16} />
                        <a href={`tel:${member.phone}`} className="hover:text-orange-600 transition-colors">
                          {member.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Linkedin size={16} />
                        <a href={member.linkedin} className="hover:text-orange-600 transition-colors">
                          LinkedIn Profile
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Heads */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em] mb-4">Departments</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Department Heads</h3>
            <p className="text-gray-600 text-lg">
              Expert leaders managing our core operational areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departmentHeads.map((head, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl border border-gray-100 text-center"
              >
                <div className="w-20 h-20 bg-orange-50 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="text-orange-600" size={40} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{head.name}</h4>
                <p className="text-orange-600 font-semibold mb-1">{head.title}</p>
                <p className="text-gray-600 text-sm mb-2">{head.department}</p>
                <p className="text-gray-500 text-sm">{head.experience} experience</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-600 uppercase tracking-[0.2em] mb-4">Our Culture</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Building Together</h3>
            <p className="text-gray-600 text-lg">
              We foster a culture of excellence, innovation, and continuous learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <Award className="text-orange-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Excellence</h4>
              <p className="text-gray-600">
                We maintain the highest standards in every project, from planning to execution.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <Users className="text-orange-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Teamwork</h4>
              <p className="text-gray-600">
                Collaboration is at the heart of our success, working together to achieve common goals.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <MapPin className="text-orange-600" size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Local Impact</h4>
              <p className="text-gray-600">
                We're proud to contribute to Harare's growth and Zimbabwe's development.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TeamPage;
