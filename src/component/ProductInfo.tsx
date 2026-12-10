import React from 'react';
import { View, Text} from 'react-native'

 type Props = {
name: string;
price:number;
category: string;
    };
const ProductInfo = ({name, price, category} :Props) => {
    return(
<View>
<Text>{name}</Text>
<Text>{price}</Text>
<Text>{category}</Text>
</View>

    );
};
export default ProductInfo;