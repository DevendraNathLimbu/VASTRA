import React from "react";
import AnnouncementBar from "../components/layout/AnnouncementBar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

interface NotFoundProps {
  homeHref?: string;
  title?: string;
  message?: string;
}

const NotFound: React.FC<NotFoundProps> = ({
  homeHref = "/",
  title = "Page not found",
  message = "Sorry, the page you are looking for doesn't exist, has been moved, or the URL was typed incorrectly.",
}) => {
  const handleGoBack = (): void => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = homeHref;
    }
  };

  return (
    <>
     <AnnouncementBar/>
     <Header/>

    <div className="relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-100 via-neutral-200 to-neutral-300 px-4 py-10 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800 sm:px-6 lg:px-8">
      {/* Decorative shades */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-neutral-900/10 blur-3xl dark:bg-white/5 sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-neutral-50/70 blur-3xl dark:bg-neutral-500/10 sm:h-96 sm:w-96" />

      <div className="relative w-full max-w-xl rounded-2xl border border-neutral-300 bg-white/80 p-6 text-center shadow-2xl backdrop-blur-md dark:border-neutral-700 dark:bg-neutral-900/80 sm:p-10 md:max-w-2xl">
        {/* 404 */}
        <h1
          aria-label="Error 404"
          className="select-none bg-gradient-to-b from-neutral-900 via-neutral-600 to-neutral-300 bg-clip-text text-7xl font-black leading-none tracking-tighter text-transparent dark:from-white dark:via-neutral-400 dark:to-neutral-700 sm:text-8xl md:text-9xl"
        >
          404
        </h1>

        <div className="mx-auto my-5 h-px w-16 bg-neutral-400 dark:bg-neutral-600 sm:my-6 sm:w-24" />

        <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 sm:text-2xl md:text-3xl">
          {title}
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
          {message}
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={homeHref}
            className="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus:ring-offset-neutral-900"
          >
            Back to Home
          </a>
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center justify-center rounded-lg border border-neutral-400 bg-transparent px-6 py-3 text-sm font-medium text-neutral-800 transition hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:ring-offset-neutral-900"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>

    <Footer/>
    </>
  );
};

export default NotFound;