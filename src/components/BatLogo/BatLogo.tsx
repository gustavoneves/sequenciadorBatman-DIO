import React from 'react';
import { View, Text, Image } from 'react-native';

import { styles } from './BatLogoStyles';
import batLogo from '../../../assets/bat-logo.png';

export function BatLogo() {
  return (
    <View>
        <Text style={styles.title}> Bat password generator</Text>
        <Image source={batLogo} style={styles.logo}></Image>
    </View>
  );
}
