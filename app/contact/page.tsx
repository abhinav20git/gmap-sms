"use client"
import { Button } from "@/components/ui/button";
import { motion, useAnimation } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
export default function Contact(){
    return(
        <div><section className="relative z-20 bg-gradient-to-br from-[#1A202C] to-[#2D3748] py-24 mt-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto mb-16 max-w-3xl text-center"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-6 text-4xl font-bold text-white">
                            Get In <span className="text-[#EB5757]">Touch</span>
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#F2C94C]"></div>
                        <p className="text-lg text-gray-300">
                            Have questions about our books or want to place an
                            order? Contact us today.
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex justify-center px-4 py-12"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {/* Card 1 */}
                            <motion.div
                                className="rounded-xl border border-white/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-sm transition hover:scale-[1.02] hover:shadow-2xl sm:p-8"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E1] shadow-md">
                                    <MapPin className="h-8 w-8 text-[#EB5757]" />
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                                    Our Location
                                </h3>
                                <p className="text-sm text-gray-300 sm:text-base">
                                    734, Kasba Peth, Pune Maharashtra, 411011
                                </p>
                            </motion.div>

                            {/* Card 2 */}
                            <motion.div
                                className="rounded-xl border border-white/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-sm transition hover:scale-[1.02] hover:shadow-2xl sm:p-8"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E1] shadow-md">
                                    <Mail className="h-8 w-8 text-[#2D3748]" />
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                                    Email Us
                                </h3>
                                <p className="text-sm text-gray-300 sm:text-base">
                                    gmappublication@gmail.com
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="mx-auto mt-16 max-w-3xl rounded-lg bg-white p-8 shadow-xl"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <form>
                            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-1 block text-sm font-medium text-gray-700"
                                    >
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1 block text-sm font-medium text-gray-700"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                        placeholder="Your email"
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label
                                    htmlFor="subject"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                    placeholder="Subject"
                                />
                            </div>
                            <div className="mb-6">
                                <label
                                    htmlFor="message"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                    placeholder="Your message"
                                ></textarea>
                            </div>
                            <div>
                                <Button className="w-full bg-[#EB5757] text-white shadow-md hover:bg-[#D64545]">
                                    Send Message
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </section></div>
    )
}