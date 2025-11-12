import React from "react";
import chefLogo from "../images/chef.png";

const Header = () => {
  return (
    <header>
      <img src={chefLogo} alt="chef logo" />
      <h1>Chef Malek &#x1F977;</h1>
    </header>
  );
};

export default Header;
