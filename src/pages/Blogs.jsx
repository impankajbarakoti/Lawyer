

  // import { useEffect } from "react";
  // import AOS from "aos";
  // import "aos/dist/aos.css";

  // export default function Blogs() {
  //   useEffect(() => {
  //     AOS.init({ duration: 800 });
  //   }, []);

  //   const blogs = [
  //     {
  //       title: "Understanding Property Law",
  //       desc: "A detailed guide to property rights and legal ownership.",
  //       img: "https://images.unsplash.com/photo-1589391886645-d51941baf7db",
  //     },
  //     {
  //       title: "Corporate Law Basics",
  //       desc: "What every business owner should know to stay compliant.",
  //       img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c",
  //     },
  //     {
  //       title: "Family Law Essentials",
  //       desc: "Legal rights and protections for families in various situations.",
  //       img: "https://images.unsplash.com/photo-1603570414135-4c8b5b0f1af4",
  //     },
  //     {
  //       title: "Tax Law Explained",
  //       desc: "Learn how tax regulations work and how to avoid penalties.",
  //       img: "https://images.unsplash.com/photo-1603484477859-abe6a73f9360",
  //     },
  //     {
  //       title: "Employment Law Rights",
  //       desc: "Your guide to workplace rights and employer obligations.",
  //       img: "https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee",
  //     },
  //     {
  //       title: "Criminal Law Overview",
  //       desc: "An introduction to criminal offenses and legal procedures.",
  //       img: "https://images.unsplash.com/photo-1555375771-14b0f6a4c66d",
  //     },
  //     {
  //       title: "Intellectual Property Law",
  //       desc: "Protecting your creations and understanding copyrights.",
  //       img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837",
  //     },
  //     {
  //       title: "Contract Law Fundamentals",
  //       desc: "Key principles every professional should know about contracts.",
  //       img: "https://images.unsplash.com/photo-1589820296156-2454bb8b3c91",
  //     },
  //   ];

  //   return (
  //     <div className="pt-24 px-6 max-w-7xl mx-auto">
  //       <h2
  //         className="text-4xl font-bold mb-10 text-center text-blue-700"
  //         data-aos="fade-up"
  //       >
  //         Latest Blogs
  //       </h2>
  //       <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
  //         {blogs.map((blog, index) => (
  //           <div
  //             key={index}
  //             className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
  //             data-aos="fade-up"
  //             data-aos-delay={index * 100}
  //           >
  //             {/* Image */}
  //             <div className="overflow-hidden">
  //               <img
  //                 src={blog.img}
  //                 alt={blog.title}
  //                 className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
  //               />
  //             </div>
  //             {/* Content */}
  //             <div className="p-5">
  //               <h3 className="text-lg font-bold mb-2 text-gray-800">
  //                 {blog.title}
  //               </h3>
  //               <p className="text-gray-600 text-sm">{blog.desc}</p>
  //               <button className="mt-4 inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors duration-200">
  //                 Read More →
  //               </button>
  //             </div>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }



  import { useState, useEffect } from "react";
  import AOS from "aos";
  import "aos/dist/aos.css";
  import BlogDetails from "./BlogsDeatils"

  export default function Blogs() {
    const [selectedBlog, setSelectedBlog] = useState(null);

    useEffect(() => {
      AOS.init({ duration: 800 });
    }, []);

    const blogs = [
      {
        title: "Understanding Property Law",
        desc: "A detailed guide to property rights and legal ownership.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoM0LqLDgCS2jB7fRLfhxETzykMkCukfEsIw&s",
        fullDesc:
          "",
      },
      {
        title: "Corporate Law Basics",
        desc: "What every business owner should know to stay compliant.",
        img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c",
        fullDesc:
          "Corporate law regulates the creation, management, and dissolution of corporations. This guide explains shareholder rights, board responsibilities, corporate governance, and compliance requirements for running a business legally...",
      },
      {
        title: "Family Law Essentials",
        desc: "Legal rights and protections for families.",
        img: "https://jayantbhatt.in/wp-content/uploads/2019/02/family-law-.jpg",
        fullDesc:
          "Family law deals with matters like marriage, divorce, child custody, and adoption. This blog explains the legal processes involved, rights of each party, and how to resolve disputes in a respectful and legal manner...",
      },
      {
        title: "Criminal Defense Strategies",
        desc: "Protecting your rights in legal proceedings.",
        img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353",
        fullDesc:
          "Facing criminal charges can be overwhelming. This article covers essential defense strategies, how lawyers build a case, and the importance of understanding your legal rights during investigation and trial...",
      },
      {
        title: "Tax Law Explained",
        desc: "Understanding your obligations and rights.",
        img: "https://images.pexels.com/photos/6863336/pexels-photo-6863336.jpeg",
        fullDesc:
          "Tax law involves rules and procedures for paying taxes to the government. We explain how to handle tax audits, deductions, and compliance to avoid penalties...",
      },
      {
        title: "Employment Law Overview",
        desc: "Know your workplace rights.",
        img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
        fullDesc:
          "Employment law covers the relationship between employers and employees, including wages, workplace safety, discrimination laws, and wrongful termination claims...",
      },
      {
        title: "Intellectual Property Law",
        desc: "Protecting your creations and ideas.",
        img: "https://images.unsplash.com/photo-1532619187608-e5375cab36aa",
        fullDesc:
          "IP law protects inventions, designs, and creative works. This blog explains copyrights, patents, and trademarks, along with steps to protect your intellectual property...",
      },
      {
        title: "Immigration Law Guidance",
        desc: "Navigating visas and citizenship.",
        img: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa",
        fullDesc:
          "Immigration law governs who can enter, stay, and work in a country. We explain visa categories, residency, citizenship processes, and legal protections for immigrants...",
      },
    ];

    if (selectedBlog) {
      return (
        <BlogDetails blog={selectedBlog} onBack={() => setSelectedBlog(null)} />
      );
    }

    return (
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <h2
          className="text-4xl font-bold mb-10 text-center text-blue-700"
          data-aos="fade-up"
        >
          Latest Blogs
        </h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 max-h-full">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="overflow-hidden">
                <img
                  src={blog.img}
                  alt={blog.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm">{blog.desc}</p>
                <button
                  onClick={() => setSelectedBlog(blog)}
                  className="mt-4 inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors duration-200"
                >
                  Read More →
                </button>

              </div>
            </div>
          ))}
        </div>

        
      </div>
    );
  }
