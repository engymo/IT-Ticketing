import React, { useEffect } from "react";
import avatar from "../assets/avatar.png";
import { motion as Motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

function Admindetails() {
    const controls = useAnimation();
    const { ref, inView } = useInView({
        triggerOnce: true, // يشتغل مرة واحدة
        threshold: 0.15,   // لما 15% من العنصر يدخل الشاشة
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [inView, controls]);

    // تعريف الانيميشن
    const list = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3, // كل عنصر يظهر بعد التاني بـ 0.3 ثانية
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <>
            <div className="flex items-center justify-center w-full sm:w-3/4 md:w-2/3 lg:w-1/2 container mx-auto h-auto md:h-screen border border-gray-400 rounded-lg mb-4 mt-20 p-4">
                <div>
                    <div className="flex items-center justify-center">
                        <img
                            src={avatar}
                            alt="Admin Avatar"
                            className="w-20 h-20 rounded-full object-cover"
                        />
                    </div>
                    <h3 className="text-lg font-semibold text-center my-5 bg-yellow-100 rounded-lg">
                        Admin Details
                    </h3>

                    {/* container بيحتوي على العناصر */}
                    <Motion.div
                        ref={ref}
                        variants={list}
                        initial="hidden"
                        animate={controls}
                        className=""
                    >
                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> Name : </span>
                            Amr Mohammad Soliman
                        </Motion.p>

                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> Email : </span>
                            amr.soliman@example.com
                        </Motion.p>

                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> Role : </span>
                            Administrator
                        </Motion.p>

                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> Permissions : </span>
                            All Access
                        </Motion.p>

                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> Last Login : </span>
                            2023-10-01
                        </Motion.p>

                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> IP : </span> 192.168.1.1
                        </Motion.p>

                        <Motion.p variants={item} className="my-3 text-gray-600 font-bold">
                            <span className="text-red-700 font-bold"> Location : </span> New
                            York, USA
                        </Motion.p>
                    </Motion.div>
                </div>
            </div>
        </>
    );
}

export default Admindetails;
