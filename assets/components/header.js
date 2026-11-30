'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faBook,
  faComments,
  faHeadSideHeadphones,
  faMinus,
  faPlus,
  faSearch,
  faShoppingCart,
  faSparkles,
  faTimes,
} from '@fortawesome/pro-regular-svg-icons';
import {
  faDiscord,
  faFacebook,
  faReddit,
} from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';
import logo from '../images/logo.svg';
import PatreonBar from './patreonBar';

const FLYOUTS = [
  {
    id: 'flyout-rules',
    label: 'Rules',
    icon: faBook,
    width: 700,
    sections: [
      {
        title: 'Core Rules',
        links: [
          ['/fate-core', 'Fate Core'],
          ['/fate-accelerated', 'Fate Accelerated'],
          ['/fate-condensed', 'Fate Condensed'],
        ],
      },
      {
        title: 'Toolkits',
        links: [
          ['/fate-system-toolkit', 'Fate System Toolkit'],
          ['/fate-accessibility-toolkit', 'Fate Accessibility Toolkit'],
          ['/fate-adversary-toolkit', 'Fate Adversary Toolkit'],
          ['/fate-horror-toolkit', 'Fate Horror Toolkit'],
          ['/fate-space-toolkit', 'Fate Space Toolkit'],
        ],
      },
      {
        title: 'Fate World Books',
        links: [
          ['/atomic-robo', 'Atomic Robo'],
          ['/venture-city', 'Venture City'],
          ['/war-of-ashes', 'War of Ashes'],
          ['/ihunt', '#iHunt'],
        ],
      },
      {
        title: 'Worlds of Adventure',
        links: [
          ['/frontier-spirit', 'Frontier Spirit'],
          ['/gods-and-monsters', 'Gods and Monsters'],
          ['/sails-full-of-stars', 'Sails Full of Stars'],
          ['/three-rocketeers', 'Three Rocketeers'],
        ],
      },
      {
        title: 'Fate Codex',
        links: [
          ['/fate-codex/fate-codex-volume-1', 'Volume 1'],
          ['/fate-codex/fate-codex-volume-2', 'Volume 2'],
          ['/fate-codex/fate-codex-volume-3', 'Volume 3'],
        ],
      },
      {
        title: 'Odds & Ends',
        links: [
          ['https://bookofhanz.com/', 'The Book of Hanz'],
          ['/odds-and-ends', 'Odds & Ends'],
        ],
      },
      {
        title: 'Previous versions of Fate',
        links: [
          ['/fate-3-era', 'Fate 3.0 Era (SOTC, DFRPG)'],
          ['/fate-2-era', 'Fate 2.0 Era'],
          ['/fate-1-era', 'Fate 1.0 Era'],
        ],
      },
    ],
  },
  {
    id: 'flyout-extras',
    label: 'Extras',
    icon: faSparkles,
    width: 350,
    simple: true,
    sections: [
      {
        title: 'More Fate Stuff for You',
        links: [
          ['/products', 'Games & Products'],
          ['/downloads', 'Downloads'],
        ],
      },
    ],
  },
  {
    id: 'flyout-actual-play',
    label: 'Actual Play',
    icon: faHeadSideHeadphones,
    width: 420,
    simple: true,
    sections: [
      {
        title: 'Watch, Listen, and Enjoy!',
        links: [
          ['/learn-to-play', 'Learn to Play Fate Series'],
          ['/actual-play', 'Actual Play List'],
        ],
      },
    ],
  },
  {
    id: 'flyout-communities',
    label: 'Communities',
    icon: faComments,
    width: 430,
    simple: true,
    sections: [
      {
        title: 'Discuss Fate Around the Web',
        links: [
          [
            'https://discord.com/invite/CeXKx8NGYU',
            'Fate Tabletop RPGs',
            faDiscord,
          ],
          ['https://www.reddit.com/r/FATErpg/', 'FATErpg Reddit', faReddit],
          [
            'https://www.facebook.com/groups/faterpg/',
            'Fate Core / Accelerated RPG',
            faFacebook,
          ],
          [
            'https://www.facebook.com/groups/FateCom/',
            'Fate Community',
            faFacebook,
          ],
        ],
      },
    ],
  },
];

function FlyoutLink({ link }) {
  const [href, label, icon] = link;
  const content = (
    <>
      {icon && <FontAwesomeIcon icon={icon} />}
      {label}
    </>
  );

  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }

  return <Link href={href}>{content}</Link>;
}

function FlyoutContent({ flyout }) {
  return (
    <>
      {flyout.sections.map((section) => (
        <dl
          className={`nav-flyout__region${flyout.simple ? ' nav-flyout__region--simple' : ''}`}
          key={section.title}
        >
          <dt>{section.title}</dt>
          {section.links.map((link) => (
            <dd key={link[0]}>
              <FlyoutLink link={link} />
            </dd>
          ))}
        </dl>
      ))}
    </>
  );
}

function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openFlyout, setOpenFlyout] = useState(null);
  const navRef = useRef(null);
  const panelRef = useRef(null);
  const panelArrowRef = useRef(null);
  const panelContentRef = useRef(null);
  const triggerRefs = useRef({});
  const activeFlyout = FLYOUTS.find(({ id }) => id === openFlyout) ?? null;

  const toggleMobileNav = () => {
    setMobileNavOpen((open) => {
      if (open) setOpenFlyout(null);
      return !open;
    });
  };

  const toggleFlyout = (id) => {
    setOpenFlyout((current) => (current === id ? null : id));
  };

  useLayoutEffect(() => {
    if (!activeFlyout) return undefined;

    const updatePanelGeometry = () => {
      const nav = navRef.current;
      const panel = panelRef.current;
      const arrow = panelArrowRef.current;
      const content = panelContentRef.current;
      const trigger = triggerRefs.current[activeFlyout.id];

      if (!nav || !panel || !arrow || !content || !trigger) return;

      const navRect = nav.getBoundingClientRect();
      const triggerRect = trigger.getBoundingClientRect();
      const width = Math.min(activeFlyout.width, navRect.width - 16);
      const preferredLeft = triggerRect.left - navRect.left;
      const left = Math.max(
        8,
        Math.min(preferredLeft, navRect.width - width - 8),
      );
      const triggerCenter =
        triggerRect.left - navRect.left + triggerRect.width / 2;

      panel.style.width = `${width}px`;
      panel.style.left = `${left}px`;
      panel.style.height = `${content.scrollHeight}px`;
      arrow.style.left = `${triggerCenter - 18}px`;
    };

    updatePanelGeometry();
    window.addEventListener('resize', updatePanelGeometry);
    return () => window.removeEventListener('resize', updatePanelGeometry);
  }, [activeFlyout]);

  return (
    <header className="site-header">
      <div className="site-header__branding">
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span className="site-header__official">The official</span>
          <Image src={logo} alt="Fate SRD Logo" className="site-header__logo" />
        </Link>
        <button
          type="button"
          className={`site-header__branding__menu-toggle${mobileNavOpen ? ' open' : ''}`}
          aria-expanded={mobileNavOpen}
          aria-controls="primary-navigation"
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          onClick={toggleMobileNav}
        >
          <FontAwesomeIcon icon={faBars} className="bars" />
        </button>
      </div>
      <div className="site-header__nav">
        <nav
          ref={navRef}
          id="primary-navigation"
          className={`nav-primary${mobileNavOpen ? ' nav-primary--open' : ''}`}
          aria-label="Primary"
          onMouseLeave={() => setOpenFlyout(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setOpenFlyout(null);
            }
          }}
        >
          <div className="site-header__branding site-header__branding--inside">
            <div>
              <span className="site-header__official">The official</span>
              <Image
                src={logo}
                alt="Fate SRD Logo"
                className="site-header__logo"
              />
            </div>
            <button
              type="button"
              className={`site-header__branding__menu-toggle${mobileNavOpen ? ' open' : ''}`}
              aria-expanded={mobileNavOpen}
              aria-controls="primary-navigation"
              aria-label="Close menu"
              onClick={toggleMobileNav}
            >
              <FontAwesomeIcon icon={faTimes} className="times" />
            </button>
          </div>
          <ul className="nav-primary__ul">
            {FLYOUTS.map((flyout) => {
              const isOpen = openFlyout === flyout.id;

              return (
                <li
                  className={`nav-primary__li has-nav-flyout nav-primary__sub${isOpen ? ' open' : ''}`}
                  id={flyout.id}
                  key={flyout.id}
                  onMouseEnter={() => setOpenFlyout(flyout.id)}
                >
                  <button
                    ref={(node) => {
                      triggerRefs.current[flyout.id] = node;
                    }}
                    type="button"
                    className="nav-primary__link nav-primary__toggle"
                    aria-expanded={isOpen}
                    onFocus={() => setOpenFlyout(flyout.id)}
                    onClick={() => {
                      if (window.matchMedia('(max-width: 599px)').matches) {
                        toggleFlyout(flyout.id);
                      } else {
                        setOpenFlyout(flyout.id);
                      }
                    }}
                  >
                    <FontAwesomeIcon
                      icon={flyout.icon}
                      className="nav-primary__link-icon"
                    />
                    <span className="nav-primary__rules-wrapper">
                      {flyout.label}
                      <FontAwesomeIcon
                        icon={faPlus}
                        className="nav-primary__sub__mobile-toggle plus"
                      />
                      <FontAwesomeIcon
                        icon={faMinus}
                        className="nav-primary__sub__mobile-toggle minus"
                      />
                    </span>
                  </button>
                  <div
                    className={`nav-flyout nav-flyout--mobile${flyout.simple ? ' nav-flyout--simple' : ''}`}
                  >
                    <FlyoutContent flyout={flyout} />
                  </div>
                </li>
              );
            })}

            <li className="nav-primary__li">
              <Link href="/store" className="nav-primary__link">
                <FontAwesomeIcon
                  icon={faShoppingCart}
                  className="nav-primary__link-icon"
                />
                Store
              </Link>
            </li>

            <li className="nav-primary__li nav-primary__li--search">
              <Link
                className="nav-primary__link"
                href="/search"
                aria-label="Search"
              >
                <FontAwesomeIcon
                  icon={faSearch}
                  className="nav-primary__link-icon"
                />
                Search
              </Link>
            </li>
          </ul>

          <span
            ref={panelArrowRef}
            className={`nav-flyout-shared-arrow${activeFlyout ? ' is-open' : ''}`}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            className={`nav-flyout nav-flyout--shared${activeFlyout?.simple ? ' nav-flyout--simple' : ''}${activeFlyout ? ' is-open' : ''}`}
            aria-hidden={!activeFlyout}
          >
            {activeFlyout && (
              <div
                ref={panelContentRef}
                className="nav-flyout__content"
                key={activeFlyout.id}
              >
                <FlyoutContent flyout={activeFlyout} />
              </div>
            )}
          </div>
        </nav>
      </div>
      <PatreonBar />
    </header>
  );
}

export default Header;
