const Footer = () => {
  return (
    <footer className="mt-12 border-t border-line py-8 text-center text-sm text-muted">
      <p>&copy; {new Date().getFullYear()} Movie App Devoloped By/Walaa Hisham </p>
      <p className="mt-1">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </footer>
  );
};

export default Footer;