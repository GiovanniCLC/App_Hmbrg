import {View, FlatList, StyleSheet} from 'react-native'
import {sandubas} from '../data/arrayProdutos'
import ProdutoCard from '../components/produtoCard'

export default function Lista() {
    return (
        <View style={{flex:1,paddingTop:16}}>
            <FlatList
                data={sandubas}
                keyExtractor={(item)=>item.id.toString()}
                renderItem={({item})=>
                    (
                    <ProdutoCard produto={item}/>
                    )
                }       
            />
        </View>
    )
}