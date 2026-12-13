export default function Footer({ author, year, repoUrl, previousRepoUrl }) {
  return (
    <footer className="site-footer">
      <p>&copy; {year} {author}</p>
      <p>
        <a href={repoUrl} target="_blank" rel="noopener noreferrer">
          Repozytorium na GitHubie
        </a>
        {' | '}
        <a href={previousRepoUrl} target="_blank" rel="noopener noreferrer">
          Poprzednia wersja (HTML/CSS/JS)
        </a>
      </p>
      <p>
        <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">
          Źródła zdjęć
        </a>
      </p>
    </footer>
  );
}
