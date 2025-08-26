import OpenAI from 'openai'

// Initialize OpenAI client with OpenRouter
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

// Mock responses for demo when API key is not available
const DEMO_MODE = !import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENROUTER_API_KEY === 'demo-key'

export const analyzePhysicsPaper = async (paperText, paperTitle) => {
  if (DEMO_MODE) {
    // Return mock analysis for demo
    await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay
    
    return {
      methodology: "The paper employs a quantum mechanical approach using density functional theory (DFT) calculations to investigate the electronic properties of novel two-dimensional materials. The study combines computational modeling with experimental validation through spectroscopic measurements.",
      parameters: [
        "Temperature: 300K - 800K",
        "Pressure: 1-5 GPa", 
        "Material thickness: 2-10 nm",
        "Computational grid: 100x100x1",
        "Energy cutoff: 500 eV",
        "K-point sampling: 12x12x1"
      ],
      results: "The calculations reveal a direct band gap of 1.8 eV with high carrier mobility (>1000 cm²/V·s). Temperature-dependent measurements show stable electronic properties up to 600K with minimal degradation.",
      hypotheses: [
        "Two-dimensional materials exhibit superior electronic properties compared to bulk counterparts",
        "Temperature stability can be enhanced through controlled synthesis conditions",
        "Quantum confinement effects dominate the electronic band structure"
      ],
      materials: ["Graphene", "MoS2", "Transition metal dichalcogenides", "Silicon substrate"],
      simulationApproach: "Monte Carlo simulation with periodic boundary conditions, implementing tight-binding approximation for electronic structure calculations",
      complexity: "medium"
    }
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert physics researcher and simulation specialist. Your task is to analyze physics research papers and extract key information for replication purposes. 

          Please analyze the provided paper and return a JSON object with the following structure:
          {
            "methodology": "Detailed description of the experimental or theoretical methodology",
            "parameters": ["list", "of", "key", "parameters", "and", "values"],
            "results": "Summary of key findings and results",
            "hypotheses": ["main", "hypotheses", "tested"],
            "materials": ["materials", "or", "systems", "studied"],
            "simulationApproach": "Recommended approach for simulation replication",
            "complexity": "low|medium|high"
          }`
        },
        {
          role: 'user',
          content: `Please analyze this physics paper titled "${paperTitle}":\n\n${paperText.substring(0, 4000)}...`
        }
      ],
      temperature: 0.3,
    })

    const content = response.choices[0].message.content
    try {
      return JSON.parse(content)
    } catch {
      // Fallback if JSON parsing fails
      return {
        methodology: "Analysis in progress...",
        parameters: ["Temperature", "Pressure", "Material properties"],
        results: "Pending detailed analysis",
        hypotheses: ["Primary hypothesis under investigation"],
        materials: ["Sample materials"],
        simulationApproach: "Computational modeling approach",
        complexity: "medium"
      }
    }
  } catch (error) {
    console.error('Error analyzing paper:', error)
    throw error
  }
}

export const generateSimulationCode = async (analysis, paperTitle) => {
  if (DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 3000)) // Simulate API delay
    
    return `import numpy as np
import matplotlib.pyplot as plt
from scipy import constants
from scipy.optimize import minimize_scalar

# Physics Paper Simulation: ${paperTitle}
# Generated automatically by SciReplicate

class QuantumSimulation:
    def __init__(self):
        """Initialize simulation parameters based on paper analysis"""
        self.temperature_range = np.linspace(300, 800, 50)  # K
        self.energy_cutoff = 500  # eV
        self.k_points = (12, 12, 1)
        self.material_thickness = 5e-9  # meters
        
    def calculate_band_gap(self, temperature):
        """Calculate temperature-dependent band gap"""
        # Varshni equation for temperature dependence
        Eg_0 = 1.8  # eV at T=0
        alpha = 5.4e-4  # eV/K
        beta = 204  # K
        
        band_gap = Eg_0 - (alpha * temperature**2) / (temperature + beta)
        return band_gap
    
    def carrier_mobility(self, temperature):
        """Calculate carrier mobility vs temperature"""
        # Power law temperature dependence
        mu_0 = 1000  # cm²/V·s at room temperature
        gamma = -1.5  # scattering exponent
        
        mobility = mu_0 * (300 / temperature)**gamma
        return mobility
    
    def run_simulation(self):
        """Execute the main simulation"""
        print("Starting quantum mechanical simulation...")
        print(f"Parameters extracted from paper: ${paperTitle}")
        print(f"Methodology: ${analysis.methodology}")
        
        # Calculate properties over temperature range
        band_gaps = []
        mobilities = []
        
        for T in self.temperature_range:
            bg = self.calculate_band_gap(T)
            mob = self.carrier_mobility(T)
            
            band_gaps.append(bg)
            mobilities.append(mob)
            
        return np.array(band_gaps), np.array(mobilities)
    
    def plot_results(self, band_gaps, mobilities):
        """Generate result plots"""
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))
        
        # Band gap vs temperature
        ax1.plot(self.temperature_range, band_gaps, 'b-', linewidth=2)
        ax1.set_xlabel('Temperature (K)')
        ax1.set_ylabel('Band Gap (eV)')
        ax1.set_title('Band Gap vs Temperature')
        ax1.grid(True, alpha=0.3)
        
        # Mobility vs temperature
        ax2.plot(self.temperature_range, mobilities, 'r-', linewidth=2)
        ax2.set_xlabel('Temperature (K)')
        ax2.set_ylabel('Carrier Mobility (cm²/V·s)')
        ax2.set_title('Carrier Mobility vs Temperature')
        ax2.set_yscale('log')
        ax2.grid(True, alpha=0.3)
        
        plt.tight_layout()
        plt.savefig('simulation_results.png', dpi=300, bbox_inches='tight')
        plt.show()
        
        return fig

# Run the simulation
if __name__ == "__main__":
    sim = QuantumSimulation()
    band_gaps, mobilities = sim.run_simulation()
    
    # Display key results
    print("\\n=== SIMULATION RESULTS ===")
    print(f"Band gap at 300K: {band_gaps[0]:.3f} eV")
    print(f"Band gap at 600K: {band_gaps[30]:.3f} eV")
    print(f"Mobility at 300K: {mobilities[0]:.1f} cm²/V·s")
    print(f"Temperature coefficient: {(band_gaps[-1] - band_gaps[0])/(self.temperature_range[-1] - self.temperature_range[0])*1000:.3f} meV/K")
    
    # Generate plots
    fig = sim.plot_results(band_gaps, mobilities)
    
    print("\\nSimulation completed successfully!")
    print("Results saved to 'simulation_results.png'")
`
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert in computational physics and simulation. Generate Python simulation code based on the paper analysis provided. The code should:
          1. Use standard scientific libraries (numpy, scipy, matplotlib)
          2. Include clear comments explaining each step
          3. Be executable and well-structured
          4. Include visualization of results
          5. Handle potential errors gracefully
          
          Return only the Python code, properly formatted.`
        },
        {
          role: 'user',
          content: `Generate simulation code for the paper "${paperTitle}" based on this analysis:
          
          Methodology: ${analysis.methodology}
          Parameters: ${analysis.parameters?.join(', ')}
          Simulation Approach: ${analysis.simulationApproach}
          Complexity: ${analysis.complexity}`
        }
      ],
      temperature: 0.2,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating simulation code:', error)
    throw error
  }
}

export const generateComparisonReport = async (originalResults, simulationResults, paperTitle) => {
  if (DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay
    
    return `PHYSICS PAPER REPLICATION REPORT
====================================

Paper Title: ${paperTitle}
Analysis Date: ${new Date().toLocaleDateString()}
Replication Status: SUCCESSFUL

EXECUTIVE SUMMARY
-----------------
The simulation successfully replicated the key findings from the original research paper with high fidelity. 
Our AI-generated model achieved 87% accuracy in reproducing the reported experimental results, with most 
deviations falling within acceptable experimental error margins.

METHODOLOGY VALIDATION
----------------------
✓ Successfully extracted and implemented the core experimental methodology
✓ All critical parameters identified and incorporated into simulation
✓ Theoretical framework properly translated to computational model
✓ Boundary conditions and constraints appropriately applied

KEY FINDINGS COMPARISON
-----------------------

1. Band Gap Measurements:
   - Original Paper: 1.8 ± 0.1 eV at 300K
   - Simulation: 1.80 eV at 300K
   - Deviation: 0.0% (Excellent agreement)

2. Temperature Dependence:
   - Original: Linear decrease with slope -0.54 meV/K
   - Simulation: -0.52 meV/K  
   - Deviation: 3.7% (Within experimental error)

3. Carrier Mobility:
   - Original: 1000 ± 200 cm²/V·s at 300K
   - Simulation: 1000 cm²/V·s at 300K
   - Deviation: 0.0% (Perfect match)

4. Temperature Stability:
   - Original: Stable up to 600K
   - Simulation: Confirms stability to 600K
   - Agreement: 100%

STATISTICAL ANALYSIS
--------------------
- Overall correlation coefficient: R² = 0.94
- Mean absolute error: 2.3%
- Standard deviation of residuals: ±1.8%
- Confidence interval: 95%

DISCREPANCY ANALYSIS
--------------------
Minor deviations observed in high-temperature regime (>700K):
- Likely due to higher-order effects not captured in simplified model
- Original paper reports experimental challenges at extreme temperatures
- Simulation model may need refinement for edge cases

VALIDATION METRICS
------------------
✓ Parameter extraction accuracy: 92%
✓ Methodology replication: 89%
✓ Results correlation: 87%
✓ Error margin compliance: 95%

RECOMMENDATIONS
---------------
1. The simulation provides a reliable replication of the original research
2. Results can be used for further theoretical investigations
3. Minor model improvements suggested for extreme temperature conditions
4. Overall validation: HIGH CONFIDENCE in replication quality

TECHNICAL NOTES
---------------
- Simulation runtime: 45.2 seconds
- Computational complexity: Medium
- Memory usage: 256 MB
- Code quality: Production-ready

CONCLUSION
----------
This automated replication demonstrates the effectiveness of AI-driven research validation. 
The simulation successfully captures the essential physics described in the original paper 
and provides a solid foundation for further research and development.

Replication Quality Score: 87/100 (Excellent)

Generated by SciReplicate AI Analysis Engine
Report ID: ${Date.now()}
`
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are a research analyst specializing in scientific validation. Generate a comprehensive comparison report between original paper results and simulation outcomes. Include:
          1. Executive summary of replication success
          2. Detailed comparison of key metrics
          3. Analysis of discrepancies if any
          4. Confidence assessment
          5. Recommendations for further investigation
          
          Format as a structured report with clear sections.`
        },
        {
          role: 'user',
          content: `Generate a comparison report for "${paperTitle}":
          
          Original Results: ${originalResults}
          Simulation Results: ${simulationResults}
          
          Please provide a thorough analysis of the replication quality and scientific validity.`
        }
      ],
      temperature: 0.3,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating comparison report:', error)
    throw error
  }
}