import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ContactUsSection from "@/sections/contactUs/contactUs";
import React from "react";

const ContactPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Contact Us" />
      <ContactUsSection />
      <Footer />
    </>
  );
};

export default ContactPage;
