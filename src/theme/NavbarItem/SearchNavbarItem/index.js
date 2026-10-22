import React from 'react';
import NavbarSearch from '@theme/Navbar/Search';
import SearchBar from '@theme/SearchBar';
import styles from './styles.module.css';

export default function SearchNavbarItem({mobile, className}) {
  if (mobile) {
    return (
      <li className={styles.mobileSearchItem}>
        <SearchBar />
      </li>
    );
  }

  return (
    <NavbarSearch className={className}>
      <SearchBar />
    </NavbarSearch>
  );
}
