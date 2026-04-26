import React from 'react'
import {Bar,Doughnut} from "react-chartjs-2"
import { Chart as ChartJS} from 'chart.js/auto'
import data from '../data/data.json'



export default function GraficoRelatorio() {
  return (
    <Bar 
        data={{
          labels: data.map((dados)=> dados.mes),
          datasets:[
            {
              label:"Lucros Retidos",
              data: data.map((dados)=> dados.lucro),
              backgroundColor:"#0B6E4F"
            },
            {
              label:"Imposto a Pagar(IVA,IRT,SELO)",
              data: data.map((dados)=> dados.imposto),
              backgroundColor:"#EF4444"
            }
          ]
        }}
        
    />
  )
}
