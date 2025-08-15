import { toast } from "react-toastify";

const getBookedAppointment = () => {
    const appointment = localStorage.getItem("bookedAppointment");
    return appointment ? JSON.parse(appointment) : [];
};

const addBookedAppointment = (id,name) => {
    const bookedAppointments = getBookedAppointment();
    if (!bookedAppointments.includes(id)) {
        bookedAppointments.push(id);
        localStorage.setItem("bookedAppointment", JSON.stringify(bookedAppointments));
        toast.success("Appointment booked with " + name + " successfully!");
    } else {
        toast.error("You already have a booking with " + name);
    }
};

const removeBookedAppointment = (id,name) => {
    const bookedAppointments = getBookedAppointment().filter(item => item !== id);
    localStorage.setItem("bookedAppointment", JSON.stringify(bookedAppointments));
    toast.error("Appointment canceled with " + name);
};

export { getBookedAppointment, addBookedAppointment, removeBookedAppointment };