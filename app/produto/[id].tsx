import {useLocalSearchParams, router} from "expo-router"
import {View, Text, Image, TouchableOpacity, StyleSheet, TouchableHighlight} from "react-native"
import {sandubas} from "../../data/arrayProdutos"

export default function Id() {
    const {id}=useLocalSearchParams<{id:string}>()
    const produto=sandubas.find((p) =>p.id===Number(id))
    if(!produto) return<Text>Esse produto não existe!</Text>
    
return(
        <View style={styles.container}>
            <Image source={produto.imagem} style={styles.imagem} resizeMode='cover'/>
            <View style={styles.info}>
                <Text style={styles.nome}>{produto.titulo}</Text>
                <Text style={styles.preco}>{produto.preco}</Text>
                <Text style={styles.descricao}>{produto.descricao}</Text>
           

            <TouchableOpacity style={styles.botaoComprar}>
                <Text style={styles.botaoComprarText}>Adicionar ao carrinho
                    
                </Text>
            </TouchableOpacity>

             <TouchableOpacity style={styles.botaoVoltar} onPress={ () => router.back()}>
                <Text style={styles.botaoVoltarText}>Voltar

                </Text>
            </TouchableOpacity>
        </View>
    </View>
    )
}

const styles=StyleSheet.create({
    container:{flex:1,backgroundColor:"#FFFFFF"},

    imagem:{width:"100%", height:300},

    info:{padding:20, gap:12},

    nome:{fontSize:24, fontWeight:"bold",color:"#000000"},

    preco:{fontSize:40, fontWeight:"600",color:"#8e0866"},

    descricao:{
        fontSize:25, lineHeight:22,color:"#555555"},

    botaoComprar:{
        backgroundColor:"#F10B0B",
        paddingVertical:14,
        borderRadius:12,
        alignItems:'center',
        marginTop:16,
    },
    botaoComprarText:{fontSize:24,
        fontWeight:"bold",
        color:"#FFFFFF"},

    botaoVoltar:{
        paddingVertical:12,
        alignItems:'center',
        marginTop:8},

    botaoVoltarText:{
        fontSize:14,
        color:"#4d4949"},

    errorText:{
        fontSize:16,
        color:"#4d4949",
        marginBottom:16},
})