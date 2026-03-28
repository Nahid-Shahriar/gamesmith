import { useEffect, useState } from 'react';


const useCredential = (credential) => {
    const id = localStorage.getItem('uId');
    const [user, setUser] = useState(null); 
    const [users, setUsers] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]); 
    const [slots, setSlots] = useState([]); 
    const [services, setServices] = useState([]);
    const [partners, setPartners] = useState([]);
    const [service, setService] = useState([]);
    const [partner, setPartner] = useState([]);
    const [slot, setSlot] = useState([]);
    const [bookingsByEmail, setBookingsByEmail] = useState([]);
    const [allBookings, setAllBookings] = useState([]);
    


    console.log(user);


    useEffect(() => {
        if(id){
            const fetchData = async () => {
                setLoading(true); // Set loading when starting fetch
                try {
                    const response = await fetch(`http://localhost:5000/user/${id}`);
                    const result = await response.json();
                    setUser(result.user);
                    setLoading(false); // Clear loading on success
                } 
                catch (error) {
                    console.error('Error fetching user:', error);
                    setLoading(false); // Clear loading on error
                    setUser(null); // Clear user on error
                }
            }
            fetchData()
        }
        else{
            setUser(null); // Set to null instead of {}
            setLoading(false); // Clear loading when no id
        }
    },[id])

    const logOut = () => {
        localStorage.removeItem("uId");
        setUser(null); 
    };

    // const createBooking = async (bookingData) => {
    //     try {
    //         const response = await fetch('http://localhost:5000/bookings', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify(bookingData)
    //         });
            
    //         const result = await response.json();
            
    //         if (result.status) {
    //             setBookings(prev => [...prev, result.booking]);
    //         }
            
    //         return result;
    //     } catch (error) {
    //         return {
    //             status: false,
    //             message: 'Failed to create booking',
    //             error: error.message
    //         };
    //     }
    // };
    

    //fetch users
    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await fetch("http://localhost:5000/users");
            const result = await response.json();
            if (result.status) {
              // Sort users by role
              const sortedUsers = result.users.sort((a, b) => {
                // Custom role ordering: admin first, then partner, then user
                const roleOrder = { admin: 1, partner: 2, user: 3 };
                return roleOrder[a.role] - roleOrder[b.role];
              });
              setUsers(sortedUsers);
            } else {
                console.log(result)
            }
          } catch (err) {
                console.log(err)
          }
        };
        fetchData();
      }, []);
    
    //fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
          try {
            const response = await fetch("http://localhost:5000/categories");
            const result = await response.json();
            if (result.status) {
              setCategories(result.categories);
            } else {
                console.log(result)
            }
          } catch (err) {
                console.log(err)
          }
        };
        fetchCategories();
      }, []);
    
    //fetch slots
    useEffect(() => {
            const fetchSlots = async () => {
                try {
                    const response = await fetch("http://localhost:5000/slots");
                    const result = await response.json();
                    if (result.status) {
                        setSlots(result.slots);
                    }
                } catch (err) {
                    console.error("Error fetching slots:", err);
                }
            };
            fetchSlots();
        }, []);

    //fetch services
    useEffect(() => {
            const fetchServices = async () => {
                  try {
                      const response = await fetch("http://localhost:5000/services");
                      const result = await response.json();
                      if (result.status) {
                          setServices(result.services);
                      }
                  } catch (err) {
                      console.error("Error fetching services:", err);
                  }
            };
            fetchServices();
        }, []);    
    
    //fetch partners
    useEffect(() => {
            const fetchPartners = async () => {
                  try {
                      const response = await fetch("http://localhost:5000/partners");
                      const result = await response.json();
                      if (result.status) {
                          setPartners(result.partners);
                      }
                  } catch (err) {
                      console.error("Error fetching partners:", err);
                  }
            };
            fetchPartners();
        }, []);

    //fetch bookings 
    // useEffect(() => {
    //     const fetchBookings = async () => {
    //         if (user?._id) {
    //             try {
    //                 const response = await fetch(`http://localhost:5000/bookings/${user._id}`);
    //                 const result = await response.json();
    //                 if (result.status) {
    //                     setBookings(result.bookings);
    //                 }
    //             } catch (err) {
    //                 console.error("Error fetching bookings:", err);
    //             }
    //         }
    //     };
    //     fetchBookings();
    // }, [user]);
    
    // Fetch payments
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:5000/payments/${user.email}`);
                const result = await response.json();
                if (result.status) {
                    setBookingsByEmail(result.payments);
                } else {
                    console.log(result);
                }
            } catch (err) {
                console.log("Error fetching Bookings:", err);
            }
        };
        
        if (user?.email) {
            fetchData();
        }
    }, [user?.email]); 

    // fetch bookings by email
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:5000/payments`);
                const result = await response.json();
                if (result.status) {
                    setAllBookings(result.payments);
                } else {
                    console.log(result);
                }
            } catch (err) {
                console.log("Error fetching Bookings:", err);
            }
        };
        
        if (user?.email) {
            fetchData();
        }
    }, [user?.email]); 

    
    return {
        user,
        setUser,
        users,
        setUsers,
        loading,
        categories, 
        setCategories,
        slots,
        setSlots,
        services, 
        setServices,
        partners, 
        setPartners,
        service, 
        setService,
        partner, 
        setPartner,
        slot,
        setSlot,
        bookingsByEmail,
        allBookings,
        logOut,
        
    }
}

export default useCredential;