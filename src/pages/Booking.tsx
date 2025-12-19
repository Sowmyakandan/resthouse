import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Wifi, Wind, Bath, Users, CreditCard, Lock } from 'lucide-react';
import { rooms } from '../data/rooms';
import { Button } from '../components/ui/Button';

export function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const room = rooms.find(r => r.id === id);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: 1,
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Initialize form with URL params
    useEffect(() => {
        const checkIn = searchParams.get('checkIn');
        const checkOut = searchParams.get('checkOut');
        const guests = searchParams.get('guests');

        if (checkIn || checkOut || guests) {
            setFormData(prev => ({
                ...prev,
                checkIn: checkIn || prev.checkIn,
                checkOut: checkOut || prev.checkOut,
                guests: guests ? parseInt(guests) : prev.guests
            }));
        }
    }, [searchParams]);

    if (!room) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold mb-4">Room not found</h2>
                <Button onClick={() => navigate('/rooms')}>Back to Rooms</Button>
            </div>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSubmitted(true);
        }, 2000);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-gray-50">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <Check className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
                <p className="text-gray-600 mb-8 max-w-md">
                    Thank you for booking with Ganesh Rest House. We have sent a confirmation email to <span className="font-semibold">{formData.email}</span>.
                </p>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8 w-full max-w-md text-left">
                    <h3 className="font-bold border-b pb-2 mb-4">Booking Summary</h3>
                    <p><span className="text-gray-500">Room:</span> {room.name}</p>
                    <p><span className="text-gray-500">Check-In:</span> {formData.checkIn}</p>
                    <p><span className="text-gray-500">Check-Out:</span> {formData.checkOut}</p>
                    <p><span className="text-gray-500">Amount Paid:</span> ₹{room.price}</p>
                </div>
                <Button onClick={() => navigate('/')}>Return Home</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
                >
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Back
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Room Details */}
                    <div>
                        <img
                            src={room.image}
                            alt={room.name}
                            className="w-full h-[400px] object-cover rounded-2xl shadow-lg mb-8"
                        />

                        <h1 className="text-3xl font-bold mb-4">{room.name}</h1>
                        <div className="flex items-center gap-4 text-2xl font-bold text-primary mb-6">
                            ₹{room.price} <span className="text-base font-normal text-gray-500">/ night</span>
                        </div>

                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">{room.description}</p>

                        <h3 className="text-xl font-bold mb-4">Amenities</h3>
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            {room.amenities.map(amenity => (
                                <div key={amenity} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                                    {amenity.includes('Wi-Fi') && <Wifi className="h-5 w-5 text-primary" />}
                                    {amenity.includes('AC') && <Wind className="h-5 w-5 text-primary" />}
                                    {amenity.includes('Bath') && <Bath className="h-5 w-5 text-primary" />}
                                    {!amenity.includes('Wi-Fi') && !amenity.includes('AC') && !amenity.includes('Bath') && <Users className="h-5 w-5 text-primary" />}
                                    <span>{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Booking & Payment Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg h-fit border border-gray-100">
                        <h2 className="text-2xl font-bold mb-6">Book This Room</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Guest Details */}
                            <div className="border-b border-gray-100 pb-6">
                                <h3 className="text-lg font-semibold mb-4">Guest Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Check In</label>
                                        <input
                                            type="date"
                                            required
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            value={formData.checkIn}
                                            onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Check Out</label>
                                        <input
                                            type="date"
                                            required
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            value={formData.checkOut}
                                            onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <label className="text-sm font-medium text-gray-700">Guests</label>
                                    <select
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                        value={formData.guests}
                                        onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                                    >
                                        {[...Array(room.capacity)].map((_, i) => (
                                            <option key={i + 1} value={i + 1}>{i + 1} Guest{i !== 0 && 's'}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Email</label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="john@example.com"
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Phone</label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="+91 98765 43210"
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Details */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-green-600" />
                                    Secure Payment
                                </h3>
                                <div className="space-y-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Card Number</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                required
                                                placeholder="0000 0000 0000 0000"
                                                maxLength={19}
                                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono"
                                                value={formData.cardNumber}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                                                    setFormData({ ...formData, cardNumber: val });
                                                }}
                                            />
                                            <CreditCard className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">Expiry Date</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="MM/YY"
                                                maxLength={5}
                                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-center font-mono"
                                                value={formData.expiry}
                                                onChange={(e) => {
                                                    let val = e.target.value.replace(/\D/g, '');
                                                    if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2);
                                                    setFormData({ ...formData, expiry: val });
                                                }}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">CVV</label>
                                            <input
                                                type="password"
                                                required
                                                placeholder="123"
                                                maxLength={3}
                                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-center font-mono"
                                                value={formData.cvv}
                                                onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, '') })}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                                        <Lock className="h-3 w-3" />
                                        Payments are processed securely via SSL encryption.
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-600">Total Price</span>
                                    <span className="text-2xl font-bold text-primary">₹{room.price}</span>
                                </div>
                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full relative"
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? (
                                        <span className="flex items-center gap-2">
                                            <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                                            Processing Payment...
                                        </span>
                                    ) : (
                                        'Confirm & Pay'
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
