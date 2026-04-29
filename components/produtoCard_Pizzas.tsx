import {router} from 'expo-router'
import {View, TouchableOpacity, Text, Image, StyleSheet} from 'react-native'
import {prodType} from '../types/prodType_Pizzas'

type Props={produto:prodType}

export default function ProdutoCard_Pizzas({produto}:Props){

    return(
        <TouchableOpacity style={styles.card}
        onPress={()=>router.push(`/produto/${produto.id}`)}> 
            <View style={styles.info}>
                <Text style={styles.titulo}></Text>
                <Text style={styles.preco}></Text>
            </View>
            <Image style={styles.imagem} source={(produto.imagem)} resizeMode='cover'/>
        </TouchableOpacity>
    )
}

const styles=StyleSheet.create({
    card:{
        backgroundColor:"#FFFFFF",
        borderRadius:16,
        marginHorizontal:16,
        marginVertical:8,
        elevation:3,
        shadowColor:"#000000",
        shadowOpacity:0.08,
        shadowRadius:8,
        flexDirection:"row",
        alignItems:"center",
        paddingHorizontal:12,
        paddingVertical:16,
    },
    info:{
        flex:1,
        gap:6
    },
    titulo:{
        fontSize:18,
        fontWeight:"700",
        color:"#000000",
    },
    preco:{
        fontSize:16,
        color:"#e63946",
        fontWeight:"600",
    },
    imagem:{
        width:110,
        height:110,
        borderRadius:12,
        marginLeft:12
    },
})