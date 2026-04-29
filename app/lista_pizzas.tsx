import {View, FlatList, StyleSheet} from 'react-native'
import {pizzas} from '../data/arrayProdutos_Pizzas'
import ProdutoCard from '../components/produtoCard_Pizzas'

export default function ListaPizzas() {
    return (
        <View style={{flex:1,paddingTop:16}}>
            <FlatList
                data={pizzas}
                keyExtractor={(item)=>item.id.toString()}
                renderItem={({item})=>
                    (
                    <ProdutoCard produto={item}/> /*vai precisar mudar para o novo card*/
                    )
                }       
            />
        </View>
    )
}