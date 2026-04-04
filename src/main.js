import './styles.css'
import { Chart } from 'chart.js/auto' // A complete build of chart.js - not advised for production, but okay for our purposes
import { csvParse } from 'd3' // A single exported module from d3 for reading csv files

async function loadAndChartData() {
  const response = await fetch('data/police_shootings_wide.csv')
	const csvText = await response.text()
	const data = csvParse(csvText)
	
  const ctx = document.getElementById('chart')
	console.log(ctx)
  	Chart.defaults.color = 'white' // sets default font color

  new Chart(
    ctx, 
    {
      type: 'line',
      data: {
        labels: data.map(d => d.Year),
				datasets: [{
					label: 'Fatal Police Shootings in the US',
					data: data.map(d => d['Fatal police shootings (US)']),
					borderColor: 'red',
					fill: false
				},
            {
					label: 'Fatal Police Shootings in Canada',
					data: data.map(d => d['Fatal police shootings (Canada)']),
					borderColor: 'blue',
					fill: false
				}]
      },
			options: {
				plugins: { // how we access our legend
					legend: {
						labels: {
							font: { // bigger font for legend
								size: 16,
								weight: 'bold'
							}
						}
					}
				},
				responsive: true,
				scales: { // where our axis options live
					y: {
						beginAtZero: true,
						title: {
							display: true,
							text: 'Number of Incidents',
							font: {
								size: 16,
								weight: 'bold'
							}
						}
					},
					x: {
						title: {
							display: true,
							text: 'Year',
							font: {
								size: 16,
								weight: 'bold'
							}
						}
					}
				}
			}
    } 
  )

  const ctx2 = document.getElementById('bar')
	console.log(ctx)
  	Chart.defaults.color = 'white' // sets default font color

  new Chart(
    ctx2, 
    {
      type: 'bar',
      data: {
        labels: data.map(d => d.Year),
				datasets: [{
					label: 'Fatal Police Shootings in the US',
					data: data.map(d => d['Fatal police shootings (US)']),
					
                    backgroundColor: 'blue',
					fill: true
				},
            {
					label: 'Fatal Police Shootings in Canada',
					data: data.map(d => d['Fatal police shootings (Canada)']),
					
                    backgroundColor: 'red',
					fill: true
				}]
      },
			options: {
				plugins: { // how we access our legend
					legend: {
						labels: {
							font: { // bigger font for legend
								size: 16,
								weight: 'bold'
							}
						}
					}
				},
				responsive: true,
				scales: { // where our axis options live
					y: {
						beginAtZero: true,
						title: {
							display: true,
							text: 'Number of Incidents',
							font: {
								size: 16,
								weight: 'bold'
							}
						}
					},
					x: {
						title: {
							display: true,
							text: 'Year',
							font: {
								size: 16,
								weight: 'bold'
							}
						}
					}
				}
			}
    } 
  )
}




loadAndChartData()