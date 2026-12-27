import React,{useState} from 'react';
import {SafeAreaView,View,Text,TextInput,Button,StyleSheet,ScrollView,Alert} from 'react-native';

const API = 'http://YOUR_PC_IP:5000/api';

export default function App(){
  const [email,setEmail]=useState('student@campus.local');
  const [password,setPassword]=useState('Student@123');
  const [token,setToken]=useState('');
  const [data,setData]=useState<any>(null);

  async function login(){
    try{
      const r=await fetch(`${API}/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
      const d=await r.json();
      if(!r.ok) throw new Error(d.message);
      setToken(d.token);
      const a=await fetch(`${API}/assignments`,{headers:{Authorization:`Bearer ${d.token}`}});
      const n=await fetch(`${API}/announcements`,{headers:{Authorization:`Bearer ${d.token}`}});
      setData({assignments:await a.json(),announcements:await n.json()});
    }catch(e:any){Alert.alert('Login failed',e.message);}
  }

  if(!token) return <SafeAreaView style={styles.container}><Text style={styles.title}>Smart Campus</Text><TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none"/><TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry/><Button title="Sign In" onPress={login}/></SafeAreaView>;

  return <SafeAreaView style={styles.container}><ScrollView><Text style={styles.title}>Student Services</Text><Text style={styles.heading}>Assignments</Text>{data?.assignments?.map((x:any)=><View style={styles.card} key={x.id}><Text style={styles.bold}>{x.title}</Text><Text>{x.subject} • Due {x.due_date}</Text></View>)}<Text style={styles.heading}>Announcements</Text>{data?.announcements?.map((x:any)=><View style={styles.card} key={x.id}><Text style={styles.bold}>{x.title}</Text><Text>{x.message}</Text></View>)}</ScrollView></SafeAreaView>;
}

const styles=StyleSheet.create({
 container:{flex:1,padding:24,backgroundColor:'#f4f7fb'},
 title:{fontSize:30,fontWeight:'700',marginBottom:25},
 heading:{fontSize:21,fontWeight:'700',marginTop:22,marginBottom:10},
 input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#ddd',borderRadius:8,padding:12,marginBottom:12},
 card:{backgroundColor:'#fff',padding:16,borderRadius:12,marginBottom:10},
 bold:{fontWeight:'700',fontSize:16}
});
