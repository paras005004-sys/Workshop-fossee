const STORAGE_KEY = 'fossee_workshops_data';

const DEFAULT_DATA = {
  users: [
    {
      id: 1,
      username: 'arjun',
      password: 'password123',
      first_name: 'Arjun',
      last_name: 'Sharma',
      email: 'arjun.sharma@iitb.ac.in',
      full_name: 'Arjun Sharma',
      group: 'coordinator',
      profile: {
        institute: 'IIT Bombay',
        department: 'Computer Science',
        phone_number: '9876543210',
        location: 'Mumbai',
        state: 'Maharashtra',
      }
    },
    {
      id: 2,
      username: 'prabhu',
      password: 'password123',
      first_name: 'Prabhu',
      last_name: 'Ramachandran',
      email: 'prabhu@fossee.in',
      full_name: 'Dr. Prabhu Ramachandran',
      group: 'instructor',
      profile: {
        institute: 'IIT Bombay',
        department: 'Aerospace Engineering',
        phone_number: '9999999999',
        location: 'Mumbai',
        state: 'Maharashtra',
      }
    }
  ],
  workshops: [
    { id: 101, coordinator_id: 3, coordinator: "Meera Iyer", institute: "NIT Trichy", workshop_type: "Python", date: "2025-03-15", status: "Accepted", instructor: "Dr. Prabhu Ramachandran" },
    { id: 102, coordinator_id: 4, coordinator: "Ravi Kumar", institute: "BITS Pilani", workshop_type: "Scilab", date: "2025-04-02", status: "Accepted", instructor: "Prof. Kannan Moudgalya" },
    { id: 201, coordinator_id: 5, coordinator: "Ananya Singh", institute: "DTU Delhi", workshop_type: "OpenFOAM", date: "2025-05-10", status: "Pending" },
    { id: 1, coordinator_id: 1, coordinator: "Arjun Sharma", institute: "IIT Bombay", workshop_type: "Python", date: "2025-08-20", status: "Pending" }
  ]
};

const getStore = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }
  return JSON.parse(data);
};

const saveStore = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const workshopService = {
  // Auth
  login: (username, password) => {
    const { users } = getStore();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem('fossee_current_user', JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    }
    return null;
  },

  register: (userData) => {
    const store = getStore();
    const newUser = {
      ...userData,
      id: Date.now(),
      full_name: `${userData.first_name} ${userData.last_name}`,
      profile: {
        institute: userData.institute,
        department: userData.department,
        phone_number: userData.phone_number,
        location: userData.location,
        state: userData.state,
      }
    };
    store.users.push(newUser);
    saveStore(store);
    return newUser;
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('fossee_current_user');
    return user ? JSON.parse(user) : null;
  },

  logout: () => {
    localStorage.removeItem('fossee_current_user');
  },

  // Workshops
  getWorkshops: () => {
    return getStore().workshops;
  },

  addWorkshop: (workshopData, user) => {
    const store = getStore();
    const newWorkshop = {
      ...workshopData,
      id: Date.now(),
      coordinator_id: user.id,
      coordinator: user.full_name,
      institute: user.profile.institute,
      status: 'Pending',
    };
    store.workshops.push(newWorkshop);
    saveStore(store);
    return newWorkshop;
  },

  acceptWorkshop: (id, instructorName) => {
    const store = getStore();
    const workshop = store.workshops.find(w => w.id === id);
    if (workshop) {
      workshop.status = 'Accepted';
      workshop.instructor = instructorName;
      saveStore(store);
      return workshop;
    }
    return null;
  }
};
