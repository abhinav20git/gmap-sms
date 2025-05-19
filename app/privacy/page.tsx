'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const privacySections = [
  {
    title: '1. Notice of Our Policy',
    content: `This Policy tells you, among other things, what information we gather from you, how we may use or disclose that information and our efforts to protect it. Please read this Policy carefully, and feel free to contact us at gmappublication@gmail.com if you have any questions regarding its contents.`,
  },
  {
    title: '2. What Types of Information Are Collected and Why',
    content: `At times, we may ask you to provide information about yourself in order to better serve you...`,
  },
  {
    title: '3. How Does GMAP PUBLICATION Use My Information?',
    content: `We use your information to identify you, assist in transactions, send marketing emails, and prepare collective profiles for internal use...`,
  },
  {
    title: '4. What GMAP PUBLICATION Does to Keep This Site Secure',
    content: `Any information you enter on our accounts setup page is encrypted before transmission to our server...`,
  },
  {
    title: '5. Special Policy on Information Regarding Children',
    content: `This Site is not directed to children under 13, and we do not knowingly collect personal information from them...`,
  },
  {
    title: '6. General',
    content: `This Policy is governed by the laws of PUNE, India. Jurisdiction lies with the state courts in PUNE. If any provision is found invalid, the rest remain enforceable...`,
  },
];

export default function PrivacyPolicyPage() {
  const contactEmail = 'gmappublication@gmail.com';

  return (
    <div className="min-h-screen bg-gray-50 mt-6 ">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600">Last updated: May 19, 2025</p>
          </motion.div>

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  <strong>GMAP PUBLICATION Private Limited</strong> and its affiliates, agents, and licensors (collectively “GMAP PUBLICATION”) are committed to protecting your privacy and the security of data on{' '}
                  <a
                    href="https://www.gmappublication.com"
                    className="text-blue-600 hover:underline"
                  >
                    www.gmappublication.com
                  </a>. Please review this Policy each time you use the site, as continued access constitutes agreement with these terms.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          {privacySections.map((section, idx) => (
            <motion.section key={idx} variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{section.content}</p>
                </CardContent>
              </Card>
            </motion.section>
          ))}

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  UNDER NO CIRCUMSTANCES SHALL GMAP PUBLICATION HAVE ANY LIABILITY WHATSOEVER FOR ANY CONSEQUENTIAL, INCIDENTAL, INDIRECT, OR SPECIAL DAMAGES ARISING OUT OF THE BREACH OF THIS POLICY, HOWEVER OCCASIONED.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Contact Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  If you have any questions or concerns regarding this Privacy Policy, please contact us at:
                </p>
                <ul className="list-disc list-inside mt-3 text-gray-700">
                  <li>
                    Email:{' '}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-blue-600 hover:underline"
                    >
                      {contactEmail}
                    </a>
                  </li>
                  <li>Location: Pune, India</li>
                </ul>
                {/* <Button asChild className="mt-4">
                  <Link href={`mailto:${contactEmail}`}>Contact Support</Link>
                </Button> */}
              </CardContent>
            </Card>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}