import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filtroClientes'
})
export class FiltroClientesPipe implements PipeTransform {

  transform(arreglo: any[], texto:string): any {
    texto=texto.toLowerCase();
    if(texto===''){
      return arreglo;
    }
    let numArticulos=0;
    let contacts=[];
    let letras=[];
    let groupedContacts=[];
     arreglo.filter(item=>{
      item.items.filter(item2=>{
        numArticulos++;
        contacts.push(item2);
      })
    });

    for(let i=0;i<=numArticulos-1;i++){
      let a:string=contacts[i]['razonsocial'];
      if (a.toLowerCase().includes(texto)){
        if(!letras.find(item => item ===a.substring(0,1))){
          letras.push(a.substring(0,1));
          let newGroup = {
            letter: a.substring(0,1),
            contacts: [],
            items: [],
        };
          for(let j=0;j<=numArticulos-1;j++){
            let b =contacts[j]['razonsocial'];
            if (b.toLowerCase().includes(texto)){
              if(a.substring(0,1)==b.substring(0,1)){
                newGroup.contacts.push(b)
                newGroup.items.push(contacts[j])
              }
            }
        }
        groupedContacts.push(newGroup);
        }
      }
    }
    return groupedContacts;
  }

}
