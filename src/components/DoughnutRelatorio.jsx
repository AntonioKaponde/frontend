import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";
import dataSource from "../data/dataSource.json";

export default function DoughnutRelatorio() {
  return (
    <Doughnut
      data={{

        datasets: [
          {
            label: "Imposto",
            data: dataSource.map((data) => data.valor),
            backgroundColor: [
              "rgb(255, 99, 132)",
              "rgb(54, 162, 235)",
              "rgb(255, 205, 86)",
            ],
            
          },
           
           
        ],
        
      }}
    />
  );
}
