const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Daily News. All rights reserved.</p>
        <p>Built with React, Redux, Express, Node.js and MongoDB.</p>
      </div>
    </footer>
  );
};

export default Footer;