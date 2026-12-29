import React from 'react';

import logo1 from "../images/clients/carlton_kodai.avif";
import logo2 from "../images/clients/mku_college_logo.webp";
import logo3 from "../images/clients/hc_mdu.webp";
import logo4 from "../images/clients/boston_logo.jpg";
import logo5 from "../images/clients/msi-logo.jpg";
import logo6 from "../images/clients/thia_mills.webp";

const ClientsSection = () => {
  // Each logo keeps its natural dimensions: they drive the width/height
  // attributes, which reserve the right box before the image loads. A wrong
  // ratio here stretches the logo, because the CSS sizes height only.
  const clients = [
    {
      name: "Carlton Kodai",
      logo: logo1,
      width: 301,
      height: 200
    },
    {
      name: "MKU",
      logo: logo2,
      width: 280,
      height: 222
    },
    {
      name: "Client 3",
      logo: logo3,
      width: 480,
      height: 513
    },
    {
      name: "Client 4",
      logo: logo4,
      width: 225,
      height: 224
    },
    {
      name: "Client 5",
      logo: logo5,
      width: 200,
      height: 200
    },
    {
      name: "Client 6",
      logo: logo6,
      width: 480,
      height: 480
    }
  ];

  return (
    <section id="clients" className="clients-section">
      <div className="container">
        <div className="section-title">
          <span>TRUSTED BY</span>
          <h2>OUR CLIENTS</h2>
          <p>We are proud to work with prestigious clients across various industries</p>
        </div>
        
        <div className="clients-grid">
          {clients.map((client, index) => (
            <div key={index}>
              <img 
                src={client.logo} 
                alt={`${client.name} logo`}
                className="client-logo"
                width={client.width}
                height={client.height}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;