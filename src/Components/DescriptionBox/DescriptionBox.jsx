import React from "react";
import "./DescriptionBox.css";
import Tabs from "../Utilities/Tabs";
import Tab from "../Utilities/Tab";
const DescriptionBox = () => {
  return (
    // <div className="descriptionbox">
    //   <div className="descriptionbox-navigator">
    //     <div className="descriptionbox-nav-box">Description</div>
    //     <div className="descriptionbox-nav-box fade">Reviews (122)</div>
    //   </div>
    //   <div className="descriptionbox-description">
    //     <p>
    //       An e-commerce website is an online platform that facilitates the
    //       buying and selling of products or services over the internet. It
    //       serves as a virtual marketplace where businesses and individuals can
    //       showcase their products, interact with customers, and conduct
    //       transactions without the need for a physical presence. E-commerce
    //       websites have gained immense popularity due to their convenience,
    //       accessibility, and the global reach they offer.
    //     </p>
    //     <p>
    //       E-commerce websites typically display products or services along with
    //       detailed descriptions, images, prices, and any available variations
    //       (e.g., sizes, colors). Each product usually has its own dedicated page
    //       with relevant information.
    //     </p>
    //   </div>
    // </div>
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
      <h1>Product Information</h1>
      </div>
      
    <Tabs  >
        <Tab value="banana" header="Product Details">
          <div className="tabs-content">
          <div className="panel-tab">
          <table>
            <tbody>
              <tr>
              <td>  Material Group</td>
              <td>ILLUSION</td>
              </tr>
              <tr>
                <td>
                  Model Series Name
                </td>
                <td>Illusion</td>
              </tr>
              <tr>
                <td>Style</td>
                <td>Modern & Contemporary</td>
              </tr>
              <tr>
                <td>
                  Type
                </td>
                <td>Chair</td>
              </tr>
              <tr>
                <td>Care Instructions	</td>
                <td>Wipe with clean dry cloth</td>
              </tr>
            </tbody>
          </table>
          </div>
          </div>
        </Tab>
        <Tab value="apple" header="Description">
          <div className="descriptionbox-description">
            <p>
              Storage and organisation are two crucial aspects of running a successful and efficient home. Nilkamal presents the easy-to-assemble Freedom Mini Medium (FMM) Cabinet. This spacious multipurpose cabinet has four adjustable shelves that can hold anything from books to clothes. Crafted from premium-quality plastic and designed to last, the FMM Cabinet is the perfect choice to organise your home and make it clutter-free. The combination of the safety lock and the tower bolt ensures secure storage, while the modern design makes the cabinet a stylish addition to any room. To make the cabinet more appealing, The brown colour is eye pleasing and so no matter what colour palette you’re looking to incorporate, if you’re in search of a storage solution that is stylish, secure, and long-lasting, the FMM Cabinet has you covered.
            </p>
          </div>
        </Tab>
        <Tab value="material" header="Material & Color">
          <div className="tabs-content">
          <div className="panel-tab">
          <table>
            <tbody>
              <tr>
              <td>  Material Group</td>
              <td>ILLUSION</td>
              </tr>
              
            </tbody>
          </table>
          </div>
          </div>
        </Tab>
      </Tabs>
      </div>
  );
};

export default DescriptionBox;
