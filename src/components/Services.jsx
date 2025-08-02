import React from "react";
import { motion } from "framer-motion";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import serviceImg1 from "../assets/service1.webp";
import serviceImg2 from "../assets/service2.webp";
import serviceImg3 from "../assets/service3.webp";
import serviceImg4 from "../assets/service4.webp";
import { fadeIn } from "../utilis/animationVariants";

const Services = () => {
  return (
    <div className="bg-[#f7f8fc]" id="services">
      <div className="pt-28 px-4 container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.2)}
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: false, amount: 0.7 }}
          className="space-y-5 text-center"
        >
          <h2 className="text-center text-4xl font-bold font-secondary text-heroBg">
            What Can We Do Together
          </h2>
          <p className="md:w-1/2 mx-auto text-center mt-4">
            We’re on a mission to create a more compassionate society—offering
            therapy for autism, parenting support, relationship counseling, and
            emotional wellness services to uplift individuals and families.
            Together, we can build a healthier, more connected world.
          </p>
        </motion.div>

        {/* React Tabs */}
        <div className="py-12 md:w-4/5 mx-auto">
          <Tabs>
            <motion.TabList
              variants={fadeIn("up", 0.2)}
              initial="hidden"
              whileInView={"show"}
              viewport={{ once: false, amount: 0.7 }}
              className="flex flex-wrap justify-between items-center md:gap-8 gap-4"
            >
              <Tab>Marital Counseling</Tab>
              <Tab>Parenting Support</Tab>
              <Tab>Therapy for Autism</Tab>
              <Tab>Self-Esteem & Mental Wellness</Tab>
            </motion.TabList>

            <TabPanel>
              <motion.div
                variants={fadeIn("up", 0.2)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.7 }}
                className="flex flex-col md:flex-row gap-8 mt-8"
              >
                <div className="md:w-1/2 bg-white rounded-lg p-12 font-secondary md:h-[460px]">
                  <h3 className="text-3xl font-semibold text-primary mb-4">
                    Relationship & Marital Counseling
                  </h3>
                  <p className="mb-8">
                    Our sessions help couples rebuild trust, improve
                    communication, and develop a deeper emotional connection in
                    a safe, judgment-free environment.
                  </p>
                  <h4 className="text-xl font-medium text-black mb-4">
                    Benefits
                  </h4>
                  <ul className="list-disc list-inside space-y-3">
                    <li>Rebuilding emotional intimacy and trust</li>
                    <li>Enhancing communication and active listening</li>
                    <li>Managing conflict constructively</li>
                    <li>Strengthening long-term commitment</li>
                  </ul>
                </div>
                <div className="md:w-1/2">
                  <img
                    src={serviceImg1}
                    alt="Couple Counseling"
                    className="w-full h-full object-cover rounded-lg md:rounded-2xl"
                  />
                </div>
              </motion.div>
            </TabPanel>
            <TabPanel>
              <motion.div
                variants={fadeIn("up", 0.2)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.7 }}
                className="flex flex-col md:flex-row gap-8 mt-8"
              >
                <div className="md:w-1/2 bg-white rounded-lg p-12 font-secondary">
                  <h3 className="text-3xl font-semibold text-primary mb-4">
                    Parenting Support & Guidance
                  </h3>
                  <p className="mb-8">
                    We help parents navigate the challenges of modern parenting
                    with professional guidance tailored to your child's
                    emotional, developmental, and educational needs.
                  </p>
                  <h4 className="text-xl font-medium text-black mb-4">
                    Benefits
                  </h4>
                  <ul className="list-disc list-inside space-y-3">
                    <li>Better understanding of child psychology</li>
                    <li>Practical parenting strategies for all ages</li>
                    <li>Handling behavioral and emotional issues</li>
                    <li>Support for academic and social development</li>
                  </ul>
                </div>
                <div className="md:w-1/2">
                  <img
                    src={serviceImg2}
                    alt="Parenting Skills"
                    className="w-full md:h-[446px] h-auto rounded-lg object-cover"
                  />
                </div>
              </motion.div>
            </TabPanel>
            <TabPanel>
              <motion.div
                variants={fadeIn("up", 0.2)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.7 }}
                className="flex flex-col md:flex-row gap-8 mt-8"
              >
                <div className="md:w-1/2 bg-white rounded-lg p-12 font-secondary">
                  <h3 className="text-3xl font-semibold text-primary mb-4">
                    Therapy for Autism
                  </h3>
                  <p className="mb-8">
                    {" "}
                    Our autism therapy sessions are tailored to support
                    individuals on the spectrum and their families. We provide a
                    compassionate, structured environment focused on
                    communication, social skills, and independence.
                  </p>
                  <h4 className="text-xl font-medium text-black mb-4">
                    Benefits
                  </h4>
                  <ul className="list-disc list-inside space-y-3">
                    <li>Enhanced communication and language skills</li>
                    <li>Development of daily living and independence skills</li>
                    <li>Behavioral interventions and coping techniques</li>
                    <li>Family involvement and guided support</li>
                  </ul>
                </div>
                <div className="md:w-1/2">
                  <img
                    src={serviceImg3}
                    alt="Therapy for Autism"
                    className="w-full md:h-[446px] h-auto rounded-lg object-cover"
                  />
                </div>
              </motion.div>
            </TabPanel>
            <TabPanel>
              <motion.div
                variants={fadeIn("up", 0.2)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.7 }}
                className="flex flex-col md:flex-row gap-8 mt-8"
              >
                <div className="md:w-1/2 bg-white rounded-lg p-12 font-secondary">
                  <h3 className="text-3xl font-semibold text-primary mb-4">
                    Self-Esteem & Mental Wellness
                  </h3>
                  <p className="mb-8">
                    We focus on empowering individuals to overcome anxiety,
                    negative self-talk, and identity issues by fostering a sense
                    of confidence and inner peace.
                  </p>
                  <h4 className="text-xl font-medium text-black mb-4">
                    Benefits
                  </h4>
                  <ul className="list-disc list-inside space-y-3">
                    <li>Boosted self-confidence and self-worth</li>
                    <li>Improved emotional regulation</li>
                    <li>Stress and anxiety management tools</li>
                    <li>Building a positive mindset and identity</li>
                  </ul>
                </div>
                <div className="md:w-1/2">
                  <img
                    src={serviceImg4}
                    alt="Self-Confidence"
                    className="w-full md:h-[446px] h-auto rounded-lg object-cover"
                  />
                </div>
              </motion.div>
            </TabPanel>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Services;
