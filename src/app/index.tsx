import React, { useState } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import MenuCard from './list/MenuCard';
export default function MenuScreen() {

  const menu = [

      { id: '1', name: 'Burger', price: 250, details: 'Chicken burger' },
    { id: '2', name: 'Pizza', price: 500, details: 'Cheese pizza' },
    { id: '3', name: 'Fries', price: 150, details: '' },
    { id: '4', name: 'Biryani', price: 300, details: 'Chicken biryani' },
    { id: '5', name: 'Sandwich', price: 200, details: '' },
  ];


  const [order, setOrder] = useState<typeof menu>([]);
  const total = order.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Campus Cafe
      </Text>
      <Text>{menu.length} items on the menu</Text>
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => setOrder([...order, item])}
          />
        )}
        ListEmptyComponent={<Text>No items found</Text>}
      />

      <Text>Items: {order.length}</Text>
      <Text>Total: Rs. {total}</Text>

      <Button
        title="Clear Order"
        onPress={() => setOrder([])}
      />

    </View>
  );
}