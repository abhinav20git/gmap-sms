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

export default function RefundPolicy() {
  // Replace with your actual email and address
  const contactEmail = 'support@yourcompany.com';
  const returnAddress = '123 Your Street, City, State, ZIP, Country';

  return (
    <div className="min-h-screen bg-gray-50 mt-8">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Refund and Returns Policy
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
                  Our refund and returns policy lasts 30 days. If 30 days have
                  passed since your purchase, we can’t offer you a full refund or
                  exchange.
                </p>
                <p className="mt-4 text-gray-700">
                  To be eligible for a return, your item must be unused and in the
                  same condition that you received it. It must also be in the
                  original packaging.
                </p>
                <p className="mt-4 text-gray-700">
                  Several types of goods are exempt from being returned.
                  Perishable goods such as food, flowers, newspapers, or magazines
                  cannot be returned. We also do not accept products that are
                  intimate or sanitary goods, hazardous materials, or flammable
                  liquids or gases.
                </p>
                <ul className="mt-4 list-disc list-inside text-gray-700">
                  <li>Gift cards</li>
                  <li>Downloadable software products</li>
                  <li>Some health and personal care items</li>
                </ul>
                <p className="mt-4 text-gray-700">
                  To complete your return, we require a receipt or proof of
                  purchase. Please do not send your purchase back to the
                  manufacturer.
                </p>
                <p className="mt-4 text-gray-700">
                  There are certain situations where only partial refunds are
                  granted:
                </p>
                <ul className="mt-2 list-disc list-inside text-gray-700">
                  <li>Book with obvious signs of use</li>
                  <li>
                    CD, DVD, VHS tape, software, video game, cassette tape, or
                    vinyl record that has been opened
                  </li>
                  <li>
                    Any item not in its original condition, is damaged, or missing
                    parts for reasons not due to our error
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Exchanges</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  We only replace items if they are defective or damaged. If you
                  need to exchange it for the same item, send us an email at{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-blue-600 hover:underline"
                  >
                    {contactEmail}
                  </a>{' '}
                  and send your item to: {returnAddress}.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Gifts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  If the item was marked as a gift when purchased and shipped
                  directly to you, you’ll receive a gift credit for the value of
                  your return. Once the returned item is received, a gift
                  certificate will be mailed to you.
                </p>
                <p className="mt-4 text-gray-700">
                  If the item wasn’t marked as a gift when purchased, or the gift
                  giver had the order shipped to themselves to give to you later,
                  we will send a refund to the gift giver, and they will find out
                  about your return.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Shipping Returns</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  To return your product, you should mail your product to:{' '}
                  {returnAddress}.
                </p>
                <p className="mt-4 text-gray-700">
                  You will be responsible for paying for your own shipping costs
                  for returning your item. Shipping costs are non-refundable. If
                  you receive a refund, the cost of return shipping will be
                  deducted from your refund.
                </p>
                <p className="mt-4 text-gray-700">
                  Depending on where you live, the time it may take for your
                  exchanged product to reach you may vary.
                </p>
                <p className="mt-4 text-gray-700">
                  If you are returning more expensive items, you may consider
                  using a trackable shipping service or purchasing shipping
                  insurance. We don’t guarantee that we will receive your returned
                  item.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Contact us at{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-blue-600 hover:underline"
                  >
                    {contactEmail}
                  </a>{' '}
                  for questions related to refunds and returns.
                </p>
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