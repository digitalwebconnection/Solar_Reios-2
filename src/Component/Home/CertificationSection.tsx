
const adani = "https://yt3.googleusercontent.com/ytc/AIdro_kU6KbeTOGgPRPyUsLkuAFsOxW3bwBzdKgqgo3PQpaEhg=s900-c-k-c0x00ffffff-no-rj"; 
const tata = "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Tata_logo.svg/1200px-Tata_logo.svg.png"; const waaree = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0j9-wfGu14Ap_ZiHcNR8gvvq-6JHW9Lwq_g&s"; 
const vikram = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGvqscKiDH0ja8y-6lnBdGQuAu43dBmkGFzg&s"; 
const renew = "https://mma.prnewswire.com/media/653741/ReNew_Power_New_Logo.jpg?p=facebook";
const CertificationSection = () => {
    const partners = [adani, tata, waaree, vikram, renew];

    return (
        <section className="w-full bg-white py-10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-0">

                {/* Heading */}
                <div className="text-center justify-center flex mb-14">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                            Trusted by Industry Leaders
                        </h2>
                        <p className="mt-4 text-lg text-gray-500">
                            Delivering premium solar solutions with global partnerships.
                        </p>
                    </div>
                    <div className="relative py-12  w-full overflow-hidden">
                        <div className="flex w-max animate-marquee gap-20 items-center">
                            {[...partners, ...partners].map((logo, index) => (
                                <div key={index} className="flex items-center hover:scale-115 justify-center">
                                    <img
                                        src={logo}
                                        alt="Solar Partner"
                                        className="h-12 md:h-18 object-contain    transition duration-300"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>

            {/* Animation */}
            <style>
                {`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }

                .animate-marquee {
                    animation: marquee 30s linear infinite;
                }

                /* Pause animation on hover */
                .group:hover .animate-marquee {
                    animation-play-state: paused;
                }
                `}
            </style>
        </section>
    );
};

export default CertificationSection;
