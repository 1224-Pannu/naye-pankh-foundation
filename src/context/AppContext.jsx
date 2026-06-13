import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- DUMMY DATA INITIALIZERS ---
  
  const initialCampaigns = [
    {
      id: 'c1',
      title: 'Feed a Child: Food Distribution Drive',
      description: 'Providing nutritious meals to children living in slums and underprivileged neighborhoods.',
      goal: 500000,
      raised: 375000,
      volunteers: 124,
      daysLeft: 12,
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
      category: 'Food Drives',
      completed: false
    },
    {
      id: 'c2',
      title: 'Shiksha: Education Kit for 1000 Kids',
      description: 'Distribution of school bags, books, stationery, and uniforms to promote rural education.',
      goal: 300000,
      raised: 285000,
      volunteers: 85,
      daysLeft: 5,
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      category: 'Education',
      completed: false
    },
    {
      id: 'c3',
      title: 'Pankh: Women Hygiene & Health Camps',
      description: 'Conducting awareness camps and distributing eco-friendly sanitary kits to rural women.',
      goal: 250000,
      raised: 120000,
      volunteers: 48,
      daysLeft: 22,
      image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80',
      category: 'Women Empowerment',
      completed: false
    },
    {
      id: 'c4',
      title: 'Project Green: 10,000 Tree Plantation',
      description: 'Urban forestation drive and setting up mini herbal gardens in community centers.',
      goal: 150000,
      raised: 150000,
      volunteers: 250,
      daysLeft: 0,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      category: 'Events',
      completed: true,
      reportPdf: 'annual_report_green_2025.pdf'
    },
    {
      id: 'c5',
      title: 'Skill India: Computer Training Center',
      description: 'Setting up computer labs to train youths in modern IT literacy and programming basics.',
      goal: 400000,
      raised: 400000,
      volunteers: 30,
      daysLeft: 0,
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      category: 'Events',
      completed: true,
      reportPdf: 'skill_center_impact_2025.pdf'
    }
  ];

  const initialEvents = [
    {
      id: 'e1',
      title: 'Mega Food Distribution Drive',
      date: '2026-06-25',
      time: '09:00 AM - 02:00 PM',
      location: 'Sanjay Gandhi Slum Complex, New Delhi',
      description: 'Volunteers will package, load, and distribute hot cooked meals and monthly grocery kits to over 500 families.',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
      category: 'Food Drives',
      isPast: false
    },
    {
      id: 'e2',
      title: 'Sunday Pathshala - Teaching Drive',
      date: '2026-06-28',
      time: '10:00 AM - 01:00 PM',
      location: 'Community Hall, Sector 15, Noida',
      description: 'Join us to teach elementary mathematics, english, and basic science to street-side children in a fun interactive way.',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
      category: 'Education',
      isPast: false
    },
    {
      id: 'e3',
      title: 'Sanitary Kit Distribution & Awareness',
      date: '2026-07-05',
      time: '11:00 AM - 03:00 PM',
      location: 'Govt School Ground, Dankaur Village',
      description: 'Spreading awareness on menstrual hygiene and health, followed by free distribution of high-quality sanitary kits.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      category: 'Women Empowerment',
      isPast: false
    },
    {
      id: 'e4',
      title: 'World Environment Day Plantation',
      date: '2026-06-05',
      time: '07:30 AM - 11:30 AM',
      location: 'Yamuna Expressway Green Belt',
      description: 'Successfully planted 1,200 native saplings in partnership with Noida Authority. 150 volunteers participated.',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80',
      category: 'Events',
      isPast: true
    },
    {
      id: 'e5',
      title: 'Health & Dental Checkup Camp',
      date: '2026-05-20',
      time: '09:00 AM - 04:00 PM',
      location: 'Village Chhalera Community Center',
      description: 'A free health screening, basic diagnosis, and dental hygiene session led by senior volunteering doctors.',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
      category: 'Healthcare',
      isPast: true
    }
  ];

  const initialDonations = [
    { id: 'd1', name: 'Rohan Sharma', amount: 5000, program: 'Food Distribution', date: '2026-06-12' },
    { id: 'd2', name: 'Priya Iyer', amount: 2500, program: 'Education Support', date: '2026-06-11' },
    { id: 'd3', name: 'Aniket Goel', amount: 10000, program: 'Women Empowerment', date: '2026-06-10' },
    { id: 'd4', name: 'Anonymous', amount: 1000, program: 'General Fund', date: '2026-06-09' },
    { id: 'd5', name: 'Meera Deshmukh', amount: 500, program: 'Tree Plantation', date: '2026-06-08' },
  ];

  const initialVolunteers = [
    { id: 'v1', name: 'Aarav Gupta', email: 'aarav@gmail.com', phone: '9876543210', college: 'IIT Delhi', city: 'New Delhi', skills: 'Teaching, Event Organizing', interests: 'Education', availability: 'Weekends', status: 'approved' },
    { id: 'v2', name: 'Neha Verma', email: 'neha@gmail.com', phone: '8765432109', college: 'LSR, Delhi University', city: 'Noida', skills: 'Graphic Design, Writing', interests: 'Women Empowerment', availability: 'Weekdays', status: 'approved' },
    { id: 'v3', name: 'Kabir Sen', email: 'kabir@gmail.com', phone: '7654321098', college: 'Amity University', city: 'Gurugram', skills: 'Photography, Media', interests: 'Environmental Initiatives', availability: 'Flexible', status: 'pending' },
  ];

  const initialBlogs = [
    {
      id: 'b1',
      title: 'How Education Can Break the Generational Cycle of Poverty',
      excerpt: 'Exploring the direct relationship between school enrollment, retention, and economic growth in local slum settlements.',
      content: 'Education is the most powerful weapon you can use to change the world. At NayePankh Foundation, we see education as more than just learning facts—it is a ticket out of poverty. By establishing pathshalas and providing education kits, we aim to build foundational skills that enable children to break free from the constraints of their backgrounds.',
      author: 'Dr. Alok Pandey (Director)',
      date: '2026-06-08',
      category: 'Education',
      tags: ['Schooling', 'Slum Education', 'Literacy'],
      image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80',
      views: 342
    },
    {
      id: 'b2',
      title: 'Menstrual Hygiene: Breaking the Taboos in Rural India',
      excerpt: 'Sanitary health is a fundamental right. Read how our volunteer team leads dialogue and distributes kits in outer rural villages.',
      content: 'Taboo, shame, and lack of awareness surrounding menstruation prevent thousands of young girls from attending school. Our programs focus on normalizing the conversation, conducting community workshops, and distributing eco-friendly sanitary kits to restore dignity and confidence.',
      author: 'Prerna Arora',
      date: '2026-06-02',
      category: 'Women Empowerment',
      tags: ['Health', 'Hygiene', 'Awareness'],
      image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80',
      views: 289
    },
    {
      id: 'b3',
      title: 'Urban Afforestation: Making Our Cities Breathe Again',
      excerpt: 'A review of our World Environment Day drive and guidelines for maintaining small green spaces in concrete jungles.',
      content: 'Trees are the lungs of our planet. With rapid urbanization, urban forest covers are depleting rapidly. This article provides a step-by-step guide on how neighborhoods can collaborate on micro-forests, select indigenous saplings, and care for green corridors.',
      author: 'Sanjeev Nair',
      date: '2026-05-28',
      category: 'Events',
      tags: ['Plantation', 'Urban Green', 'Ecology'],
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      views: 195
    }
  ];

  // --- STATE DEFINITIONS ---
  const [campaigns, setCampaigns] = useState(() => {
    const saved = localStorage.getItem('np_campaigns');
    return saved ? JSON.parse(saved) : initialCampaigns;
  });

  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('np_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem('np_donations');
    return saved ? JSON.parse(saved) : initialDonations;
  });

  const [volunteers, setVolunteers] = useState(() => {
    const saved = localStorage.getItem('np_volunteers');
    return saved ? JSON.parse(saved) : initialVolunteers;
  });

  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('np_blogs');
    return saved ? JSON.parse(saved) : initialBlogs;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('np_currentUser');
    if (saved) return JSON.parse(saved);
    // Default logged-in volunteer (simulate dashboard view)
    return {
      name: 'Amit Patel',
      email: 'amit.patel@gmail.com',
      phone: '9512345678',
      college: 'Delhi Technological University',
      city: 'Delhi',
      skills: 'Web Development, Design',
      interests: 'Education, Skill Development',
      availability: 'Weekends',
      hoursVolunteered: 24,
      points: 120,
      joinedDate: '2026-01-15',
      registeredEventIds: ['e1'], // pre-registered for Event 1
      isApproved: true
    };
  });

  const [toasts, setToasts] = useState([]);
  const [newsletterSubscribers, setNewsletterSubscribers] = useState(() => {
    const saved = localStorage.getItem('np_subscribers');
    return saved ? JSON.parse(saved) : [];
  });

  // --- LOCALSTORAGE SYNC ---
  useEffect(() => {
    localStorage.setItem('np_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem('np_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('np_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('np_volunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem('np_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('np_currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('np_subscribers', JSON.stringify(newsletterSubscribers));
  }, [newsletterSubscribers]);

  // --- ACTIONS & MUTATIONS ---

  const triggerToast = (message, type = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const addDonation = (donation) => {
    const newDonation = {
      id: 'd' + (Date.now()),
      name: donation.name || 'Anonymous',
      amount: Number(donation.amount),
      program: donation.program || 'General Fund',
      date: new Date().toISOString().split('T')[0]
    };
    setDonations((prev) => [newDonation, ...prev]);
    
    // Simulate updating campaign raise progress if donating to a matching campaign category
    setCampaigns((prevCampaigns) => 
      prevCampaigns.map((camp) => {
        const matchingCategory = 
          (donation.program.includes('Food') && camp.category.includes('Food')) ||
          (donation.program.includes('Education') && camp.category.includes('Education')) ||
          (donation.program.includes('Women') && camp.category.includes('Women')) ||
          (donation.program.includes('Tree') && camp.category.includes('Events'));
        if (matchingCategory && !camp.completed) {
          const newRaised = Math.min(camp.raised + newDonation.amount, camp.goal);
          return {
            ...camp,
            raised: newRaised,
            completed: newRaised >= camp.goal
          };
        }
        return camp;
      })
    );

    triggerToast(`Thank you, ${newDonation.name}! Donation of ₹${newDonation.amount} received.`, 'success');
  };

  const registerVolunteer = (newVol) => {
    const isDuplicate = volunteers.some(v => v.email.toLowerCase() === newVol.email.toLowerCase());
    if (isDuplicate) {
      triggerToast('A volunteer application with this email already exists.', 'error');
      return false;
    }
    
    const formattedVol = {
      id: 'v' + (Date.now()),
      ...newVol,
      status: 'pending'
    };
    
    setVolunteers((prev) => [...prev, formattedVol]);
    triggerToast('Application submitted successfully! It is pending approval.', 'success');
    return true;
  };

  const approveVolunteer = (id) => {
    setVolunteers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: 'approved' } : v))
    );
    // If it matches dummy currentUser's email, approve them
    const approvedVol = volunteers.find(v => v.id === id);
    if (approvedVol && approvedVol.email === currentUser.email) {
      setCurrentUser(prev => ({ ...prev, isApproved: true }));
    }
    triggerToast('Volunteer approved successfully.', 'success');
  };

  const rejectVolunteer = (id) => {
    setVolunteers((prev) => prev.filter((v) => v.id !== id));
    triggerToast('Volunteer application rejected.', 'warning');
  };

  const addEvent = (evt) => {
    const newEvt = {
      id: 'e' + (Date.now()),
      ...evt,
      isPast: false
    };
    setEvents((prev) => [newEvt, ...prev]);
    triggerToast(`New event "${evt.title}" created successfully!`, 'success');
  };

  const registerForEvent = (eventId) => {
    if (!currentUser.isApproved) {
      triggerToast('Your volunteer application is still pending approval.', 'error');
      return;
    }

    if (currentUser.registeredEventIds.includes(eventId)) {
      triggerToast('You are already registered for this event.', 'warning');
      return;
    }

    // Update currentUser state
    const updatedUser = {
      ...currentUser,
      registeredEventIds: [...currentUser.registeredEventIds, eventId]
    };
    setCurrentUser(updatedUser);

    // Update event registrant counts or active volunteers counter
    triggerToast('Registered successfully for the event!', 'success');
  };

  const addBlog = (blog) => {
    const newBlog = {
      id: 'b' + (Date.now()),
      ...blog,
      date: new Date().toISOString().split('T')[0],
      views: 0
    };
    setBlogs((prev) => [newBlog, ...prev]);
    triggerToast('Blog article published successfully!', 'success');
  };

  const addCampaign = (camp) => {
    const newCamp = {
      id: 'c' + (Date.now()),
      ...camp,
      raised: 0,
      volunteers: 0,
      completed: false
    };
    setCampaigns((prev) => [newCamp, ...prev]);
    triggerToast('Campaign launched successfully!', 'success');
  };

  const updateUserProfile = (profile) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...profile
    }));
    triggerToast('Profile updated successfully.', 'success');
  };

  const addVolunteerHours = (hours) => {
    setCurrentUser((prev) => {
      const newHours = prev.hoursVolunteered + Number(hours);
      // Earn 5 points per hour
      const newPoints = prev.points + (Number(hours) * 5);
      return {
        ...prev,
        hoursVolunteered: newHours,
        points: newPoints
      };
    });
    triggerToast(`Added ${hours} hours to volunteer record. You earned ${hours * 5} impact points!`, 'success');
  };

  const subscribeNewsletter = (email) => {
    if (newsletterSubscribers.includes(email.toLowerCase())) {
      triggerToast('You are already subscribed to our newsletter.', 'warning');
      return;
    }
    setNewsletterSubscribers((prev) => [...prev, email.toLowerCase()]);
    triggerToast('Thank you for subscribing to our newsletter!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        campaigns,
        events,
        donations,
        volunteers,
        blogs,
        currentUser,
        toasts,
        newsletterSubscribers,
        addDonation,
        registerVolunteer,
        approveVolunteer,
        rejectVolunteer,
        addEvent,
        registerForEvent,
        addBlog,
        addCampaign,
        updateUserProfile,
        addVolunteerHours,
        subscribeNewsletter,
        triggerToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
